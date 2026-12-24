using System.Text.Json;
using cfg;
using Common.Config;
using Serilog;

namespace Common.Modules.Config;

/// <summary>Luban JSON 配置原子加载与热重载管理器（SemaphoreSlim 互斥 + 失败自动回滚）</summary>
public sealed class ConfigManager
{
    private readonly SemaphoreSlim _reloadLock = new(1, 1);
    private readonly List<IConfigModule> _modules = new();
    private Tables? _currentTables;

    public Tables CurrentTables
    {
        get
        {
            return Volatile.Read(ref _currentTables) ?? throw new InvalidOperationException("Luban Tables 尚未加载");
        }
    }

    public void RegisterModule(IConfigModule configModule)
    {
        if (!_modules.Contains(configModule))
        {
            _modules.Add(configModule);
        }
    }

    private static string ResolveJsonText(string tableName)
    {
        var fileName = $"{tableName}.json";
        string[] candidatePaths =
        [
            Path.Combine(AppContext.BaseDirectory, "..", "config", "json", fileName),
            Path.Combine(AppContext.BaseDirectory, "config", "json", fileName),
            Path.Combine(Directory.GetCurrentDirectory(), "config", "json", fileName)
        ];

        foreach (var candidatePath in candidatePaths)
        {
            if (File.Exists(candidatePath))
            {
                return File.ReadAllText(candidatePath);
            }
        }

        return ConfigLoader.ReadEmbeddedConfigJson(fileName);
    }

    public async Task<string> ReloadAsync()
    {
        await _reloadLock.WaitAsync();
        try
        {
            var newTables = new Tables(tableName =>
            {
                var jsonContent = ResolveJsonText(tableName);
                using var jsonDocument = JsonDocument.Parse(jsonContent);
                return jsonDocument.RootElement.Clone();
            });

            Volatile.Write(ref _currentTables, newTables);
            foreach (var configModule in _modules)
            {
                configModule.OnConfigReloaded(newTables);
            }

            var resultMessage = $"Luban 配置加载成功 (shops={newTables.TbShopConfig.DataList.Count}, ranks={newTables.TbRankConfig.DataList.Count}, board={newTables.TbGlobalConfig.BoardSize})";
            Serilog.Log.Information("{Msg}", resultMessage);
            return resultMessage;
        }
        finally
        {
            _reloadLock.Release();
        }
    }
}
