import React, { useMemo } from "react";
import { useData } from "../../state/DataContext";
import { useRouter } from "../../app/router/RouterProvider";
import MockMap from "./MockMap";
import LoadingState from "../../components/LoadingState";
import ErrorState from "../../components/ErrorState";
import EmptyState from "../../components/EmptyState";

// 演示点位坐标（百分比），映射到前若干家门店。
const PIN_COORDS = [
  { x: 25, y: 32 },
  { x: 70, y: 28 },
  { x: 45, y: 52 },
  { x: 30, y: 72 },
  { x: 80, y: 64 },
  { x: 58, y: 40 },
  { x: 18, y: 58 },
  { x: 74, y: 78 },
];

export default function MapView() {
  const { stores, gatherings, loading, error, reload } = useData();
  const { navigate } = useRouter();

  const points = useMemo(() => {
    const activeStoreIds = new Set(
      gatherings.filter((g) => g.status === "recruiting").map((g) => g.storeId)
    );
    return stores.slice(0, PIN_COORDS.length).map((store, i) => ({
      id: store.id,
      x: PIN_COORDS[i].x,
      y: PIN_COORDS[i].y,
      name: store.name.replace(/\s*\(演示门店\)\s*/, ""),
      hasActivity: activeStoreIds.has(store.id),
      store,
    }));
  }, [stores, gatherings]);

  if (loading) return <LoadingState rows={3} />;
  if (error) return <ErrorState onAction={reload} />;
  if (points.length === 0) return <EmptyState title="暂无门店点位" />;

  return <MockMap points={points} onEnter={(id) => navigate("store-detail", { storeId: id })} />;
}
