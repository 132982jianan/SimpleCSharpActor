using Proto;

namespace Game.Modules.Account.Manager;

/// <summary>账号与区服相关下行协议统一组装器</summary>
public sealed class AccountProtoManager
{
    public AccountLoginResp BuildAccountLoginResponse(string accountId, SectorInfo defaultSectorInfo)
    {
        return new()
        {
            AccountId = accountId,
            DefaultSector = defaultSectorInfo
        };
    }

    public SectorListResp BuildSectorListResponse(SectorInfo sectorInfo)
    {
        var sectorListResp = new SectorListResp();
        sectorListResp.Sectors.Add(sectorInfo);
        return sectorListResp;
    }

    public PlayerLoginResp BuildPlayerLoginError(ErrorCode errorCode, int sectorId, long serverTime)
    {
        return new()
        {
            Code = errorCode,
            SectorId = sectorId,
            ServerTime = serverTime
        };
    }
}
