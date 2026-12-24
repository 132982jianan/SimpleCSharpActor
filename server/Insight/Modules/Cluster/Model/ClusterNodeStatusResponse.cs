using System.Text.Json.Serialization;

namespace Insight.Modules.Cluster.Model;

/// <summary>Insight 展示的单个集群节点实时巡检状态</summary>
public sealed class ClusterNodeStatusResponse
{
    [JsonPropertyName("nodeKind")] public string NodeKind { get; set; } = "";
    [JsonPropertyName("nodeId")] public int NodeId { get; set; }
    [JsonPropertyName("processName")] public string ProcessName { get; set; } = "";
    [JsonPropertyName("privateIp")] public string PrivateIp { get; set; } = "";
    [JsonPropertyName("privateRpcPort")] public int PrivateRpcPort { get; set; }
    [JsonPropertyName("publicIp")] public string PublicIp { get; set; } = "";
    [JsonPropertyName("publicPort")] public int PublicPort { get; set; }
    [JsonPropertyName("reachable")] public bool Reachable { get; set; }
    [JsonPropertyName("startInstant")] public long StartInstant { get; set; }
    [JsonPropertyName("systemTimeMillis")] public long SystemTimeMillis { get; set; }
    [JsonPropertyName("gameTimeMillis")] public long GameTimeMillis { get; set; }
    [JsonPropertyName("offsetMillis")] public long OffsetMillis { get; set; }
    [JsonPropertyName("usedMemoryMb")] public long UsedMemoryMb { get; set; }
    [JsonPropertyName("maxMemoryMb")] public long MaxMemoryMb { get; set; }
    [JsonPropertyName("availableProcessors")] public int AvailableProcessors { get; set; }
    [JsonPropertyName("error")] public string Error { get; set; } = "";
}
