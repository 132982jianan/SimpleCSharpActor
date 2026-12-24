namespace Common.Context;

/// <summary>集群五类节点类型枚举</summary>
public enum NodeKind
{
    Portal,
    Game,
    Center,
    Room,
    Insight
}

/// <summary>NodeKind 命名与服务名扩展方法</summary>
public static class NodeKindExtensions
{
    public static string ToLowerName(this NodeKind nodeKind)
    {
        return nodeKind switch
        {
            NodeKind.Portal => "portal",
            NodeKind.Game => "game",
            NodeKind.Center => "center",
            NodeKind.Room => "room",
            NodeKind.Insight => "insight",
            _ => throw new ArgumentOutOfRangeException(nameof(nodeKind), nodeKind, "未知节点类型")
        };
    }

    public static string ServiceName(this NodeKind nodeKind)
    {
        return $"simple-csharp-actor-{nodeKind.ToLowerName()}";
    }

    public static NodeKind ParseNodeKind(string rawNodeKind)
    {
        return rawNodeKind.Trim().ToLowerInvariant() switch
        {
            "portal" => NodeKind.Portal,
            "game" => NodeKind.Game,
            "center" => NodeKind.Center,
            "room" => NodeKind.Room,
            "insight" => NodeKind.Insight,
            _ => throw new ArgumentException($"不支持的节点类型: {rawNodeKind}", nameof(rawNodeKind))
        };
    }

    public static bool TryParseNodeKind(string? rawNodeKind, out NodeKind nodeKind)
    {
        if (string.IsNullOrWhiteSpace(rawNodeKind))
        {
            nodeKind = default;
            return false;
        }
        switch (rawNodeKind.Trim().ToLowerInvariant())
        {
            case "portal":
                nodeKind = NodeKind.Portal;
                return true;
            case "game":
                nodeKind = NodeKind.Game;
                return true;
            case "center":
                nodeKind = NodeKind.Center;
                return true;
            case "room":
                nodeKind = NodeKind.Room;
                return true;
            case "insight":
                nodeKind = NodeKind.Insight;
                return true;
            default:
                nodeKind = default;
                return false;
        }
    }

    public static readonly NodeKind[] AllKinds =
    [
        NodeKind.Portal,
        NodeKind.Game,
        NodeKind.Center,
        NodeKind.Room,
        NodeKind.Insight
    ];
}
