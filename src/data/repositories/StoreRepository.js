// Store 数据访问接口（Repository）。
// 当前实现读取本地 mock；未来切换真实 API 时，只需新增 ApiStoreRepository 实现同一接口，
// 在 repositories/index.js 工厂里替换，页面与状态层无需改动。
//
// 所有方法返回 Promise（即使 mock 也异步），让页面从第一天就处理 loading/error。

import { mockStores } from "../mockData";

export class MockStoreRepository {
  async list(filters = {}) {
    let result = mockStores;
    if (filters.venueType && filters.venueType !== "全部") {
      result = result.filter((s) => s.venueType === filters.venueType);
    }
    if (filters.district && filters.district !== "全部") {
      result = result.filter((s) => s.address.includes(filters.district));
    }
    return Promise.resolve(result);
  }

  async getById(id) {
    return Promise.resolve(mockStores.find((s) => s.id === id) || null);
  }
}
