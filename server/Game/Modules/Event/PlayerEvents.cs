using Common.Modules.Event;
using Game.Modules.Player.Actor;

namespace Game.Modules.Event;

/// <summary>玩家首次或重登拉起 PlayerActor 后的登录事件（在 PlayerActor 邮箱内顺序执行）</summary>
public sealed record PlayerLoginEvent(PlayerActorState PlayerState, bool IsNewPlayer) : IEventData;

/// <summary>模块数据同步事件（登录及跨逻辑日触发，用于同步商城货架等模块下行）</summary>
public sealed record PlayerSyncModuleDataEvent(PlayerActorState PlayerState, string DayKey, bool IsDayChanged) : IEventData;

/// <summary>模块数据同步完毕后事件（用于执行依赖已同步数据的收尾动作）</summary>
public sealed record PlayerLoginAfterSyncEvent(PlayerActorState PlayerState) : IEventData;
