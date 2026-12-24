using Serilog;

namespace Common.Log;

/// <summary>统一结构化通信日志助手（区分 client_msg / http_msg / rpc_msg / actor_msg）</summary>
public static class MsgLog
{
    public static void Actor(string actorOrigin, string askName, long costMillis, bool succeeded)
    {
        if (succeeded)
        {
            Serilog.Log.Information("[ACTOR] origin={Origin} ask={Ask} costMs={CostMs}", actorOrigin, askName, costMillis);
        }
        else
        {
            Serilog.Log.Warning("[ACTOR-ERR] origin={Origin} ask={Ask} costMs={CostMs}", actorOrigin, askName, costMillis);
        }
    }

    public static void Rpc(string direction, string rpcMethod, string peerOrigin, long costMillis, bool succeeded, string? errorMessage = null)
    {
        if (succeeded)
        {
            Serilog.Log.Information("[RPC-{Dir}] method={Method} from={Peer} costMs={CostMs}", direction, rpcMethod, peerOrigin, costMillis);
        }
        else
        {
            Serilog.Log.Warning("[RPC-{Dir}-ERR] method={Method} from={Peer} costMs={CostMs} err={Err}", direction, rpcMethod, peerOrigin, costMillis, errorMessage ?? "");
        }
    }

    public static void Http(string httpMethod, string requestPath, int statusCode, long costMillis, string? responseSummary = null)
    {
        var truncatedSummary = responseSummary is { Length: > 4096 } ? responseSummary[..4096] + "...(truncated)" : responseSummary;
        if (statusCode < 400)
        {
            Serilog.Log.Information("[HTTP] {Method} {Path} status={Status} costMs={CostMs} body={Body}", httpMethod, requestPath, statusCode, costMillis, truncatedSummary ?? "");
        }
        else
        {
            Serilog.Log.Warning("[HTTP-ERR] {Method} {Path} status={Status} costMs={CostMs} body={Body}", httpMethod, requestPath, statusCode, costMillis, truncatedSummary ?? "");
        }
    }

    public static void Client(string direction, long sessionId, long playerId, string messageName, int payloadByteLength)
    {
        Serilog.Log.Debug("[CLIENT-{Dir}] sid={SessionId} pid={PlayerId} msg={Msg} bytes={Bytes}", direction, sessionId, playerId, messageName, payloadByteLength);
    }
}
