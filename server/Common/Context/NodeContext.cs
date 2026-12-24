namespace Common.Context;

/// <summary>当前进程节点上下文（在启动第 1 步初始化身份，第 4 步初始化完整 NodeInfo）</summary>
public static class NodeContext
{
    private static NodeKind _kind = NodeKind.Game;
    private static NodeId _nodeId = new(1);
    private static string _processName = "node1";
    private static long _startInstant = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
    private static NodeInfo? _selfNodeInfo;

    public static NodeKind Kind
    {
        get
        {
            return _kind;
        }
    }

    public static NodeId NodeId
    {
        get
        {
            return _nodeId;
        }
    }

    public static string ProcessName
    {
        get
        {
            return _processName;
        }
    }

    public static long StartInstant
    {
        get
        {
            return _startInstant;
        }
    }

    public static NodeInfo SelfNodeInfo
    {
        get
        {
            return _selfNodeInfo ?? throw new InvalidOperationException("NodeContext.SelfNodeInfo 尚未初始化");
        }
    }

    public static NodeInfo? TrySelfNodeInfo
    {
        get
        {
            return _selfNodeInfo;
        }
    }

    public static void InitIdentity(NodeKind nodeKind, NodeId nodeId)
    {
        _kind = nodeKind;
        _nodeId = nodeId;
        _processName = $"{nodeKind.ToLowerName()}{nodeId.Id}";
        _startInstant = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        _selfNodeInfo = null;
    }

    public static void InitNodeInfo(NodeInfo nodeInfo)
    {
        _selfNodeInfo = nodeInfo;
    }
}
