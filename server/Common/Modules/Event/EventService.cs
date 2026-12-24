using Common.Service;
using Serilog;

namespace Common.Modules.Event;

/// <summary>
/// 进程内同步顺序异步事件总线（不跨线程，保持调用方 Actor 串行语义）：
/// - 防重复订阅（按 listenerKey 去重）；
/// - 支持可选错误隔离回调，避免单一模块异常中断登录同步链路。
/// </summary>
public sealed class EventService : IService
{
    private sealed record ListenerEntry(string Key, Func<IEventData, Task> Handler);

    private readonly Dictionary<Type, List<ListenerEntry>> _listeners = new();
    private readonly object _lock = new();

    public ServiceOrder Order
    {
        get
        {
            return ServiceOrder.Event;
        }
    }

    public void Subscribe<TEvent>(string listenerKey, Func<TEvent, Task> eventHandler) where TEvent : class, IEventData
    {
        lock (_lock)
        {
            if (!_listeners.TryGetValue(typeof(TEvent), out var listenerList))
            {
                listenerList = new List<ListenerEntry>();
                _listeners[typeof(TEvent)] = listenerList;
            }
            if (listenerList.Any(listenerEntry => listenerEntry.Key == listenerKey))
            {
                throw new InvalidOperationException($"EventService 重复订阅事件 {typeof(TEvent).Name}: key={listenerKey}");
            }
            listenerList.Add(new ListenerEntry(listenerKey, rawEventData => eventHandler((TEvent)rawEventData)));
        }
    }

    public async Task PublishAsync<TEvent>(TEvent eventData, Action<string, Exception>? onListenerFailure = null)
        where TEvent : class, IEventData
    {
        List<ListenerEntry>? listenerSnapshot;
        lock (_lock)
        {
            listenerSnapshot = _listeners.TryGetValue(typeof(TEvent), out var listenerList) ? listenerList.ToList() : null;
        }
        if (listenerSnapshot is null)
        {
            return;
        }

        foreach (var listenerEntry in listenerSnapshot)
        {
            try
            {
                await listenerEntry.Handler(eventData);
            }
            catch (Exception exception)
            {
                if (onListenerFailure is not null)
                {
                    onListenerFailure(listenerEntry.Key, exception);
                }
                else
                {
                    Serilog.Log.Error(exception, "EventService 事件 {Event} 监听器 {Key} 执行异常", typeof(TEvent).Name, listenerEntry.Key);
                    throw;
                }
            }
        }
    }
}
