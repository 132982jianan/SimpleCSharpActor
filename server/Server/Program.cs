using System.Runtime.InteropServices;
using Center;
using Common.Context;
using Game;
using Insight;
using Portal;
using Room;

// 解析 --kind=<portal|game|center|room|insight> 与 --id=<N>
string? nodeKindArgument = null;
int nodeIdArgument = 1;

for (var argumentIndex = 0; argumentIndex < args.Length; argumentIndex++)
{
    var currentArgument = args[argumentIndex];
    if (currentArgument.StartsWith("--kind=", StringComparison.OrdinalIgnoreCase))
    {
        nodeKindArgument = currentArgument["--kind=".Length..];
    }
    else if (currentArgument.Equals("--kind", StringComparison.OrdinalIgnoreCase) && argumentIndex + 1 < args.Length)
    {
        nodeKindArgument = args[++argumentIndex];
    }
    else if (currentArgument.StartsWith("--id=", StringComparison.OrdinalIgnoreCase))
    {
        nodeIdArgument = int.Parse(currentArgument["--id=".Length..]);
    }
    else if (currentArgument.Equals("--id", StringComparison.OrdinalIgnoreCase) && argumentIndex + 1 < args.Length)
    {
        nodeIdArgument = int.Parse(args[++argumentIndex]);
    }
}

if (string.IsNullOrWhiteSpace(nodeKindArgument) || !NodeKindExtensions.TryParseNodeKind(nodeKindArgument, out var nodeKind))
{
    Console.Error.WriteLine("用法: dotnet Server.dll --kind=<portal|game|center|room|insight> --id=<N>");
    Environment.ExitCode = 1;
    return;
}

if (nodeIdArgument < 1)
{
    Console.Error.WriteLine($"非法的节点编号 --id={nodeIdArgument}，必须 >= 1");
    Environment.ExitCode = 1;
    return;
}

using var shutdownCancellationTokenSource = new CancellationTokenSource();
void TriggerShutdown()
{
    if (!shutdownCancellationTokenSource.IsCancellationRequested)
    {
        shutdownCancellationTokenSource.Cancel();
    }
}

Console.CancelKeyPress += (_, cancelEventArgs) =>
{
    cancelEventArgs.Cancel = true;
    TriggerShutdown();
};

using var sigTermRegistration = PosixSignalRegistration.Create(PosixSignal.SIGTERM, signalContext =>
{
    signalContext.Cancel = true;
    TriggerShutdown();
});
using var sigIntRegistration = PosixSignalRegistration.Create(PosixSignal.SIGINT, signalContext =>
{
    signalContext.Cancel = true;
    TriggerShutdown();
});

var nodeId = new NodeId(nodeIdArgument);

await (nodeKind switch
{
    NodeKind.Portal => PortalStart.RunAsync(nodeId, shutdownCancellationTokenSource.Token),
    NodeKind.Game => GameStart.RunAsync(nodeId, shutdownCancellationTokenSource.Token),
    NodeKind.Center => CenterStart.RunAsync(nodeId, shutdownCancellationTokenSource.Token),
    NodeKind.Room => RoomStart.RunAsync(nodeId, shutdownCancellationTokenSource.Token),
    NodeKind.Insight => InsightStart.RunAsync(nodeId, shutdownCancellationTokenSource.Token),
    _ => throw new ArgumentOutOfRangeException()
});
