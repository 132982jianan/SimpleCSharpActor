using Google.Protobuf;

namespace Common.Actor;

/// <summary>投递至 Actor 邮箱的单条消息信封</summary>
internal sealed class ActorEnvelope
{
    public required Type AskType { get; init; }
    public required string AskName { get; init; }
    public required IMessage Payload { get; init; }
    public required bool Spawning { get; init; }
    public TaskCompletionSource<IMessage>? ReplyCompletionSource { get; init; }
}
