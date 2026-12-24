using System.Text.Json.Serialization;

namespace Portal.Modules.Game.Model;

/// <summary>Portal 集群就绪健康检查响应</summary>
public sealed class HealthResponse
{
    [JsonPropertyName("status")] public string Status { get; set; } = "STARTING";
    [JsonPropertyName("gameCount")] public int GameCount { get; set; }
    [JsonPropertyName("centerCount")] public int CenterCount { get; set; }
    [JsonPropertyName("roomCount")] public int RoomCount { get; set; }
}
