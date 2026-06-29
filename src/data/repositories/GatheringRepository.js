// Gathering（组局）数据访问接口。
// 当前实现读取本地 mock。新建的组局在内存中追加（与 0.1 行为一致，刷新即重置）。

import { mockGatherings } from "../mockData";

export class MockGatheringRepository {
  async list(filters = {}) {
    let result = mockGatherings.filter((g) => g.status === "recruiting");
    if (filters.activityType && filters.activityType !== "全部") {
      result = result.filter((g) => g.activityType === filters.activityType);
    }
    if (filters.storeId) {
      result = result.filter((g) => g.storeId === filters.storeId);
    }
    return Promise.resolve(result);
  }

  async getById(id) {
    return Promise.resolve(mockGatherings.find((g) => g.id === id) || null);
  }

  async listAll() {
    return Promise.resolve(mockGatherings);
  }
}
