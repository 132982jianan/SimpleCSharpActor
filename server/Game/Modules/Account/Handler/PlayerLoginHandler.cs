using Common.Di;
using Game.ClientMessage;
using Game.Modules.Account.Actor;
using Proto;

namespace Game.Modules.Account.Handler;

/*
 功能：选服进入游戏并拉起 PlayerActor 请求处理器。
 */
public sealed class PlayerLoginHandler : IAccountRequestHandler<PlayerLoginReq>
{
    [Inject] private AccountService _accountService = null!;

    public Task HandleAsync(AccountActor accountActor, PlayerLoginReq playerLoginReq)
    {
        return _accountService.HandlePlayerLoginReqAsync(accountActor, playerLoginReq);
    }
}
