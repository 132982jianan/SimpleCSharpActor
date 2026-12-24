using Common.Actor;
using Rpc;
using Xunit;

namespace Server.Tests;

/// <summary>组合式 Channel+Task Actor 框架并发串行隔离、自调用死锁检测与排空关闭单元测试</summary>
public sealed class ActorFrameworkTests
{
    private readonly record struct TestActorId(long Id) : IActorId
    {
        public static string ActorTypeName
        {
            get
            {
                return "TestActor";
            }
        }

        public override string ToString()
        {
            return Id.ToString();
        }
    }

    private sealed class TestActorState : IActorState
    {
        public int Counter { get; set; }
    }

    [Fact]
    public async Task ConcurrentCalls_ShouldExecuteStrictlySerially_WithZeroDataRace()
    {
        var actorManager = new ActorManager();
        actorManager.Serve<TestActorId, TestActorState>()
            .ProtoRequestSpawn<PlayerHeartbeatAsk, ActorAnswer>(async (actorContext, _, _) =>
            {
                var actorState = actorContext.StateOrInsert(() => new TestActorState());
                var previousCounter = actorState.Counter;
                await Task.Yield(); // 刻意跨 await 换线程验证严格串行与内存可见性
                actorState.Counter = previousCounter + 1;
                return new ActorAnswer { Ok = true };
            })
            .ProtoRequest<PlayerSaveProfileAsk, GameGomokuSettleAnswer>((actorContext, _) =>
            {
                var currentCounter = actorContext.MustState().Counter;
                return Task.FromResult(new GameGomokuSettleAnswer { Ok = true, NewScore = currentCounter });
            });

        var testActorId = new TestActorId(1001);
        var callTasks = Enumerable.Range(0, 500)
            .Select(_ => actorManager.CallProtoAsync<TestActorId, TestActorState, PlayerHeartbeatAsk, ActorAnswer>(testActorId, new PlayerHeartbeatAsk()))
            .ToArray();

        await Task.WhenAll(callTasks);

        var finalAnswer = await actorManager.CallProtoAsync<TestActorId, TestActorState, PlayerSaveProfileAsk, GameGomokuSettleAnswer>(
            testActorId, new PlayerSaveProfileAsk());
        Assert.NotNull(finalAnswer);
        Assert.Equal(500, finalAnswer!.NewScore);
    }

    [Fact]
    public async Task SelfCall_ShouldThrowSelfCallDeadlockImmediately()
    {
        var actorManager = new ActorManager();
        var deadlockCaught = false;

        actorManager.Serve<TestActorId, TestActorState>()
            .ProtoRequestSpawn<PlayerHeartbeatAsk, ActorAnswer>(async (actorContext, _, _) =>
            {
                actorContext.StateOrInsert(() => new TestActorState());
                try
                {
                    await actorManager.CallProtoAsync<TestActorId, TestActorState, PlayerSaveProfileAsk, ActorAnswer>(
                        actorContext.Id, new PlayerSaveProfileAsk());
                }
                catch (ActorException actorException) when (actorException.Kind == ActorErrorKind.SelfCallDeadlock)
                {
                    deadlockCaught = true;
                }
                return new ActorAnswer { Ok = true };
            })
            .ProtoRequest<PlayerSaveProfileAsk, ActorAnswer>((_, _) => Task.FromResult(new ActorAnswer { Ok = true }));

        var heartbeatAnswer = await actorManager.CallProtoAsync<TestActorId, TestActorState, PlayerHeartbeatAsk, ActorAnswer>(
            new TestActorId(2002), new PlayerHeartbeatAsk());

        Assert.NotNull(heartbeatAnswer);
        Assert.True(deadlockCaught);
    }

    [Fact]
    public async Task CloseAndFinalize_ShouldInvokeOnCloseAndDrain()
    {
        var actorManager = new ActorManager();
        var closeHookInvoked = false;

        actorManager.Serve<TestActorId, TestActorState>()
            .ProtoSpawn<SessionConnectedAsk, ActorAnswer>((actorContext, _) =>
            {
                actorContext.StateOrInsert(() => new TestActorState());
                actorContext.OnClose(() =>
                {
                    closeHookInvoked = true;
                    return Task.CompletedTask;
                });
                return Task.FromResult(new ActorAnswer { Ok = true });
            })
            .ProtoRequest<SessionShutdownAsk, ActorAnswer>((actorContext, _) =>
            {
                actorContext.Close();
                return Task.FromResult(new ActorAnswer { Ok = true });
            });

        var testActorId = new TestActorId(3003);
        var connectedAnswer = await actorManager.CallProtoAsync<TestActorId, TestActorState, SessionConnectedAsk, ActorAnswer>(
            testActorId, new SessionConnectedAsk());
        Assert.NotNull(connectedAnswer);
        Assert.Equal(1, actorManager.ActiveCount<TestActorId, TestActorState>());

        await actorManager.FinalizeProtoAsync<TestActorId, TestActorState, SessionShutdownAsk>(
            new SessionShutdownAsk { Reason = "test" });

        Assert.Equal(0, actorManager.ActiveCount<TestActorId, TestActorState>());
        Assert.True(closeHookInvoked);
    }
}
