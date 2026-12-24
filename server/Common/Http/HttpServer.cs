using System.Diagnostics;
using System.Reflection;
using System.Text.Json;
using Common.Context;
using Common.Log;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Server.Kestrel.Core;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace Common.Http;

/*
 功能：ASP.NET Core Kestrel HTTP 服务端封装（基于 [HttpEndpoint] + IHttpController<TReq, TResp> 自动路由绑定、重复路由强校验、CORS、no-store 与结构化日志）。
 */
public sealed class HttpServer : IAsyncDisposable
{
    private static readonly JsonSerializerOptions RequestJsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    private WebApplication? _webApplication;

    public async Task StartAsync(int listenPort, IReadOnlyList<IHttpController> httpControllers)
    {
        var routeRegistry = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var bindings = new List<(HttpEndpointAttribute Endpoint, IHttpController Controller, Type RequestType, MethodInfo HandleMethod)>();

        foreach (var httpController in httpControllers)
        {
            var controllerType = httpController.GetType();
            var endpointAttribute = controllerType.GetCustomAttribute<HttpEndpointAttribute>()
                ?? throw new InvalidOperationException($"HTTP 控制器缺少 [HttpEndpoint] 特性: {controllerType.Name}");

            var genericInterface = controllerType.GetInterfaces()
                .FirstOrDefault(interfaceType =>
                    interfaceType.IsGenericType && interfaceType.GetGenericTypeDefinition() == typeof(IHttpController<,>))
                ?? throw new InvalidOperationException($"HTTP 控制器必须实现 IHttpController<TReq, TResp>: {controllerType.Name}");

            var requestType = genericInterface.GetGenericArguments()[0];
            var handleMethod = genericInterface.GetMethod(nameof(IHttpController<object, object>.HandleAsync))
                ?? throw new InvalidOperationException($"未找到 HandleAsync 方法: {controllerType.Name}");

            var allRoutes = new List<string> { endpointAttribute.Route };
            allRoutes.AddRange(endpointAttribute.AliasRoutes);
            foreach (var route in allRoutes)
            {
                var routeKey = $"{endpointAttribute.Verb.ToString().ToUpperInvariant()} {route}";
                if (!routeRegistry.Add(routeKey))
                {
                    throw new InvalidOperationException($"HTTP 重复注册路由: {routeKey}");
                }
            }

            bindings.Add((endpointAttribute, httpController, requestType, handleMethod));
        }

        var webAppBuilder = WebApplication.CreateSlimBuilder();
        webAppBuilder.Logging.ClearProviders();
        webAppBuilder.WebHost.ConfigureKestrel(kestrelOptions =>
        {
            kestrelOptions.ListenAnyIP(listenPort, listenOptions =>
            {
                listenOptions.Protocols = HttpProtocols.Http1;
            });
        });

        webAppBuilder.Services.AddCors(corsOptions =>
        {
            corsOptions.AddDefaultPolicy(policyBuilder =>
            {
                policyBuilder.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
            });
        });

        var webApplication = webAppBuilder.Build();
        webApplication.UseCors();

        webApplication.Use(async (httpContext, nextMiddleware) =>
        {
            var stopwatch = Stopwatch.StartNew();
            var callOrigin = $"{NodeContext.ProcessName}.http.{httpContext.Request.Method}:{httpContext.Request.Path}";
            httpContext.Response.Headers.CacheControl = "no-store";
            using var originScope = CallOrigin.Scope(callOrigin);
            try
            {
                await nextMiddleware();
                stopwatch.Stop();
                MsgLog.Http(httpContext.Request.Method, httpContext.Request.Path, httpContext.Response.StatusCode, stopwatch.ElapsedMilliseconds);
            }
            catch (Exception exception)
            {
                stopwatch.Stop();
                MsgLog.Http(httpContext.Request.Method, httpContext.Request.Path, 500, stopwatch.ElapsedMilliseconds, exception.Message);
                httpContext.Response.StatusCode = 500;
                await httpContext.Response.WriteAsJsonAsync(new { ok = false, message = exception.Message });
            }
        });

        foreach (var (endpointAttribute, httpController, requestType, handleMethod) in bindings)
        {
            var allRoutes = new List<string> { endpointAttribute.Route };
            allRoutes.AddRange(endpointAttribute.AliasRoutes);

            foreach (var route in allRoutes)
            {
                MapRoute(webApplication, endpointAttribute.Verb, route, httpController, requestType, handleMethod);
                Serilog.Log.Information("已注册 HTTP 路由: {Method} {Route} -> {Controller}",
                    endpointAttribute.Verb.ToString().ToUpperInvariant(), route, httpController.GetType().Name);
            }
        }

        await webApplication.StartAsync();
        _webApplication = webApplication;
        Serilog.Log.Information("HttpServer 已监听对外 HTTP 端口: :{Port} (process={Process})", listenPort, NodeContext.ProcessName);
    }

    private static void MapRoute(
        WebApplication webApplication,
        HttpVerb httpVerb,
        string route,
        IHttpController httpController,
        Type requestType,
        MethodInfo handleMethod)
    {
        async Task ExecuteEndpointAsync(HttpContext httpContext)
        {
            object requestObject;
            if (httpVerb == HttpVerb.Post || httpVerb == HttpVerb.Put)
            {
                using var bodyReader = new StreamReader(httpContext.Request.Body);
                var rawBody = await bodyReader.ReadToEndAsync().ConfigureAwait(false);
                if (!string.IsNullOrWhiteSpace(rawBody))
                {
                    requestObject = JsonSerializer.Deserialize(rawBody, requestType, RequestJsonOptions)
                        ?? Activator.CreateInstance(requestType)!;
                }
                else
                {
                    requestObject = Activator.CreateInstance(requestType)!;
                }
            }
            else
            {
                requestObject = Activator.CreateInstance(requestType)!;
            }

            var invokeTask = (Task)handleMethod.Invoke(httpController, [httpContext, requestObject])!;
            await invokeTask.ConfigureAwait(false);
            var resultProperty = invokeTask.GetType().GetProperty("Result")!;
            var responseObject = resultProperty.GetValue(invokeTask);
            await Results.Json(responseObject).ExecuteAsync(httpContext).ConfigureAwait(false);
        }

        switch (httpVerb)
        {
            case HttpVerb.Get:
                webApplication.MapGet(route, ExecuteEndpointAsync);
                break;
            case HttpVerb.Post:
                webApplication.MapPost(route, ExecuteEndpointAsync);
                break;
            case HttpVerb.Put:
                webApplication.MapPut(route, ExecuteEndpointAsync);
                break;
            case HttpVerb.Delete:
                webApplication.MapDelete(route, ExecuteEndpointAsync);
                break;
            default:
                throw new ArgumentOutOfRangeException(nameof(httpVerb), httpVerb, "不支持的 HTTP 方法");
        }
    }

    public async Task StopAsync()
    {
        if (_webApplication is not null)
        {
            using var cancellationTokenSource = new CancellationTokenSource(TimeSpan.FromSeconds(5));
            try
            {
                await _webApplication.StopAsync(cancellationTokenSource.Token);
            }
            catch
            {
            }
        }
    }

    public async ValueTask DisposeAsync()
    {
        if (_webApplication is not null)
        {
            await _webApplication.DisposeAsync();
            _webApplication = null;
        }
    }
}
