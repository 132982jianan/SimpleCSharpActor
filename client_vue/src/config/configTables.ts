import { Tables, type GlobalConfig, type RankConfig, type ShopConfig } from './gen/schema'
import tbGlobalConfigJson from './json/tbglobalconfig.json'
import tbRankConfigJson from './json/tbrankconfig.json'
import tbShopConfigJson from './json/tbshopconfig.json'

const JSON_MAP: Record<string, unknown> = {
  tbglobalconfig: tbGlobalConfigJson,
  tbrankconfig: tbRankConfigJson,
  tbshopconfig: tbShopConfigJson,
}

/**
 * 基于 Luban 导出的 TS Schema + JSON 数据构造只读前端配置表容器。
 */
export const configTables = new Tables((file: string) => {
  // 1. 按表名从静态导入映射中查找对应 JSON 数据
  const data = JSON_MAP[file]
  // 2. 缺失配置数据时抛出明确异常，避免静默运行错误
  if (!data) {
    throw new Error(`未找到前端 Luban 配置表数据: ${file}`)
  }
  // 3. 返回配置表原始数据供 Tables 构造器解析
  return data
})

export const globalConfig: GlobalConfig = configTables.TbGlobalConfig.getData()

/** 获取全量排行榜配置列表 */
export function getRankConfigList(): RankConfig[] {
  // 1. 直接返回 Luban 排行榜配置表的全量记录
  return configTables.TbRankConfig.getDataList()
}

/** 按排行榜 ID 查询单条排行榜配置 */
export function getRankConfig(rankId: number): RankConfig | undefined {
  // 1. 从排行榜配置表中按主键检索配置项
  return configTables.TbRankConfig.get(rankId)
}

/** 获取按展示顺序升序排列的商城商品配置列表 */
export function getShopConfigList(): ShopConfig[] {
  // 1. 拷贝原始商品列表并按 sortOrder 升序排序返回
  return [...configTables.TbShopConfig.getDataList()].sort((a, b) => a.sortOrder - b.sortOrder)
}

/** 按商品 ID 查询单条商城商品配置 */
export function getShopConfig(shopId: number): ShopConfig | undefined {
  // 1. 从商城配置表中按商品主键检索配置项
  return configTables.TbShopConfig.get(shopId)
}

/** 查询商城每日免费领取商品对应的欢乐豆数量 */
export function getFreeShopBeans(): number {
  // 1. 查找价格为 0 分的免费档位商品配置
  const freeItem = getShopConfigList().find((item) => item.priceFen === 0)
  // 2. 返回该档位欢乐豆数量，未配置时回退默认值 200
  return freeItem?.beans ?? 200
}
