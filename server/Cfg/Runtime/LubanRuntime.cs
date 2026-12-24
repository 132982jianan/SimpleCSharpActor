namespace Luban;

/// <summary>Luban 反序列化基类</summary>
public abstract class BeanBase
{
    public abstract int GetTypeId();
}

/// <summary>Luban 配置反序列化异常</summary>
public sealed class SerializationException : Exception
{
    public SerializationException(string message) : base(message)
    {
    }
}
