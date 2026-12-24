using Common.Context;
using Common.Db;
using Common.Mongo;
using Common.Service;

namespace Common.Modules.Id;

/// <summary>分布式发号服务（DB 原子自增用于 Player/Room/Replay，内存 IdGroup 用于 Session/Chat）</summary>
public sealed class IdService : IService
{
    private IdGroup _sessionIdGroup = new(1);
    private IdGroup _chatMsgIdGroup = new(2);

    public ServiceOrder Order
    {
        get
        {
            return ServiceOrder.Core;
        }
    }

    public Task OnAfterInitAsync()
    {
        var nodeSeed = (int)NodeContext.Kind * 64 + NodeContext.NodeId.Id;
        _sessionIdGroup = new IdGroup(nodeSeed & 0x1FF);
        _chatMsgIdGroup = new IdGroup((nodeSeed + 512) & 0x3FF);
        return Task.CompletedTask;
    }

    public long NextSessionId()
    {
        return _sessionIdGroup.NextId();
    }

    public long NextChatMsgUid()
    {
        return _chatMsgIdGroup.NextId();
    }

    public async Task<long> NextPlayerIdAsync()
    {
        var sequenceValue = await NextGlobalSeqAsync(SeqType.Player);
        return PlayerId.GenPlayerId(sequenceValue, GlobalDb.AreaCode).Raw;
    }

    public Task<long> NextGomokuRoomIdAsync()
    {
        return NextGlobalSeqAsync(SeqType.GomokuRoom);
    }

    public Task<long> NextGomokuReplayIdAsync()
    {
        return NextGlobalSeqAsync(SeqType.GomokuReplay);
    }

    private static async Task<long> NextGlobalSeqAsync(SeqType seqType)
    {
        var updatedGlobal = await GameDb.Global.DbGlobal.IncAsync(DbGlobal.FixedId, seqType.FieldPath(), 1);
        return updatedGlobal.Seq.TryGetValue(seqType.Key(), out var sequenceValue) ? sequenceValue : 1;
    }
}
