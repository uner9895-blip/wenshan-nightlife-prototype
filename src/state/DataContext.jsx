import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { storeRepository, gatheringRepository } from "../data/repositories";
import {
  loadUserGatherings,
  saveUserGatherings,
  clearPersistedState,
} from "../data/persistence";

// 数据上下文：门店 / 组局目录数据，来源于 Repository（现为 mock，未来可换真实 API）。
// 统一承载 loading / error，页面据此显示加载与错误状态。

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [stores, setStores] = useState([]);
  const [gatherings, setGatherings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [storeList, gatheringList] = await Promise.all([
        storeRepository.list(),
        gatheringRepository.listAll(),
      ]);
      setStores(storeList);
      // mock 目录 + 本地持久化的用户自建组局（刷新后保留；易失模式下为空）。
      setGatherings([...gatheringList, ...loadUserGatherings()]);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const addGathering = useCallback((gathering) => {
    setGatherings((prev) => [...prev, gathering]);
    saveUserGatherings([...loadUserGatherings(), gathering]);
  }, []);

  // debug reset：清空本地持久化并重新加载干净的 mock 目录。
  const resetUserData = useCallback(() => {
    clearPersistedState();
    load();
  }, [load]);

  const api = useMemo(
    () => ({
      stores,
      gatherings,
      loading,
      error,
      reload: load,
      addGathering,
      resetUserData,
      getStoreById: (id) => stores.find((s) => s.id === id) || null,
      getGatheringById: (id) => gatherings.find((g) => g.id === id) || null,
      getRecruitingByStore: (storeId) =>
        gatherings.filter((g) => g.storeId === storeId && g.status === "recruiting"),
    }),
    [stores, gatherings, loading, error, load, addGathering, resetUserData]
  );

  return <DataContext.Provider value={api}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData 必须在 DataProvider 内使用");
  return ctx;
}
