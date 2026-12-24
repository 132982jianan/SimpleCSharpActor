using Common.Actor;
using Common.Db;

namespace Game.Modules.Account.Actor;

/// <summary>AccountActor 独占状态（绑定 DbAccount、活跃 SessionId 与已登录角色 PlayerId）</summary>
public sealed class AccountActorState : IActorState
{
    public required DbAccount DbAccount { get; set; }
    public required long SessionId { get; set; }
    public long? PlayerId { get; set; }

    public string AccountId
    {
        get
        {
            return DbAccount.AccountId;
        }
    }

    public string LoginName
    {
        get
        {
            return DbAccount.LoginName;
        }
    }
}
