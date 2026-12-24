namespace Common.Log;

/// <summary>基于 AsyncLocal 的全链路调用源透传与当前运行 Actor 标识（对标 Rust tokio::task_local!）</summary>
public static class CallOrigin
{
    private static readonly AsyncLocal<string?> OriginHolder = new();
    private static readonly AsyncLocal<(Type GroupType, object ActorId)?> CurrentActorHolder = new();

    public static string Current
    {
        get
        {
            return OriginHolder.Value ?? "-";
        }
    }

    public static (Type GroupType, object ActorId)? CurrentActor
    {
        get
        {
            return CurrentActorHolder.Value;
        }
    }

    public static IDisposable Scope(string callOrigin)
    {
        var previousOrigin = OriginHolder.Value;
        OriginHolder.Value = callOrigin;
        return new RestoreScope(() =>
        {
            OriginHolder.Value = previousOrigin;
        });
    }

    public static IDisposable ScopeActor(string callOrigin, Type actorGroupType, object actorId)
    {
        var previousOrigin = OriginHolder.Value;
        var previousActor = CurrentActorHolder.Value;
        OriginHolder.Value = callOrigin;
        CurrentActorHolder.Value = (actorGroupType, actorId);
        return new RestoreScope(() =>
        {
            OriginHolder.Value = previousOrigin;
            CurrentActorHolder.Value = previousActor;
        });
    }

    private sealed class RestoreScope : IDisposable
    {
        private readonly Action _restoreAction;
        private bool _disposed;

        public RestoreScope(Action restoreAction)
        {
            _restoreAction = restoreAction;
        }

        public void Dispose()
        {
            if (_disposed)
            {
                return;
            }
            _disposed = true;
            _restoreAction();
        }
    }
}
