using Common.Db;
using MongoDB.Driver;

namespace Common.Mongo;

/// <summary>全服业务集合统一入口与索引初始化器</summary>
public sealed class GameDb
{
    public DbCollection<int, DbGlobal> DbGlobal { get; }
    public DbCollection<string, DbAccount> DbAccount { get; }
    public DbCollection<long, DbPlayer> DbPlayer { get; }
    public DbCollection<long, DbGomokuReplay> DbGomokuReplay { get; }

    private static GameDb? _global;
    public static GameDb Global
    {
        get
        {
            return _global ?? throw new InvalidOperationException("GameDb 尚未初始化");
        }
    }

    private GameDb(IMongoDatabase mongoDatabase)
    {
        DbGlobal = new DbCollection<int, DbGlobal>(mongoDatabase);
        DbAccount = new DbCollection<string, DbAccount>(mongoDatabase);
        DbPlayer = new DbCollection<long, DbPlayer>(mongoDatabase);
        DbGomokuReplay = new DbCollection<long, DbGomokuReplay>(mongoDatabase);
    }

    public static async Task<GameDb> StartAsync()
    {
        var gameDb = new GameDb(MongoClientWrapper.Global.Database);
        await gameDb.EnsureIndexesAsync();
        _global = gameDb;
        Serilog.Log.Information("MongoDB 业务集合与索引初始化完成");
        return gameDb;
    }

    private async Task EnsureIndexesAsync()
    {
        var replayIndexManager = DbGomokuReplay.Raw.Indexes;
        await replayIndexManager.CreateManyAsync(
        [
            new CreateIndexModel<DbGomokuReplay>(
                Builders<DbGomokuReplay>.IndexKeys
                    .Ascending(Field(Common.Db.DbGomokuReplay.FieldBlackPlayerId))
                    .Descending(Field(Common.Db.DbGomokuReplay.FieldEndedAt))),
            new CreateIndexModel<DbGomokuReplay>(
                Builders<DbGomokuReplay>.IndexKeys
                    .Ascending(Field(Common.Db.DbGomokuReplay.FieldWhitePlayerId))
                    .Descending(Field(Common.Db.DbGomokuReplay.FieldEndedAt))),
            new CreateIndexModel<DbGomokuReplay>(
                Builders<DbGomokuReplay>.IndexKeys
                    .Ascending(Field(Common.Db.DbGomokuReplay.FieldExpireAt)))
        ]);

        await DbPlayer.Raw.Indexes.CreateOneAsync(
            new CreateIndexModel<DbPlayer>(
                Builders<DbPlayer>.IndexKeys.Ascending("accountId")));
    }

    private static FieldDefinition<DbGomokuReplay> Field(string fieldName)
    {
        return fieldName;
    }
}
