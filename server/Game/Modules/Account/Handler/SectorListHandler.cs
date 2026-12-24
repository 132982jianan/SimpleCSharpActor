using Common.Di;
using Game.ClientMessage;
using Game.Modules.Account.Actor;
using Proto;

namespace Game.Modules.Account.Handler;

/*
 功能：获取默认 1 服区服列表与角色摘要请求处理器。
 */
public sealed class SectorListHandler : IAccountRequestHandler<SectorListReq>
{
    [Inject] private AccountService _accountService = null!;

    public Task HandleAsync(AccountActor accountActor, SectorListReq sectorListReq)
    {
        return _accountService.HandleSectorListReqAsync(accountActor, sectorListReq);
    }
}
