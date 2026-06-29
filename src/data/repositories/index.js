// Repository 工厂：集中决定数据来源实现。
// 现在：全部用 Mock 实现。
// 未来：在此按环境变量切换为 Api* 实现，上层（DataContext / 页面）零改动。

import { MockStoreRepository } from "./StoreRepository";
import { MockGatheringRepository } from "./GatheringRepository";

export const storeRepository = new MockStoreRepository();
export const gatheringRepository = new MockGatheringRepository();
