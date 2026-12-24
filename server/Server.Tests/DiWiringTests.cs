using Center;
using Common;
using Common.Actor;
using Common.Di;
using Game;
using Game.ClientMessage;
using Insight;
using Portal;
using Room;
using Xunit;

namespace Server.Tests;

/// <summary>五类节点 DI 容器装配完整性与 17 个客户端上行协议防重防漏单元测试</summary>
public sealed class DiWiringTests
{
    private static void VerifyNodeWiring(Action<DiContainer> registerNodeBeans, bool verifyGameHandlers = false)
    {
        var diContainer = new DiContainer();
        CommonStart.RegisterCommonBeans(diContainer);
        registerNodeBeans(diContainer);
        diContainer.InjectAllAndValidate();

        var actorManager = diContainer.MustGet<ActorManager>();
        foreach (var actorHandler in diContainer.GetAllActorHandlers())
        {
            actorHandler.RegisterHandlers(actorManager);
        }

        if (verifyGameHandlers)
        {
            var playerRequestRegistry = diContainer.MustGet<PlayerRequestRegistry>();
            playerRequestRegistry.ValidateAllOddMsgIdsRegistered();
        }
    }

    [Fact]
    public void PortalNode_DiWiring_ShouldPass()
    {
        VerifyNodeWiring(PortalStart.RegisterBeans);
    }

    [Fact]
    public void GameNode_DiWiring_And_17ClientHandlers_ShouldPass()
    {
        VerifyNodeWiring(GameStart.RegisterBeans, verifyGameHandlers: true);
    }

    [Fact]
    public void CenterNode_DiWiring_ShouldPass()
    {
        VerifyNodeWiring(CenterStart.RegisterBeans);
    }

    [Fact]
    public void RoomNode_DiWiring_ShouldPass()
    {
        VerifyNodeWiring(RoomStart.RegisterBeans);
    }

    [Fact]
    public void InsightNode_DiWiring_ShouldPass()
    {
        VerifyNodeWiring(InsightStart.RegisterBeans);
    }
}
