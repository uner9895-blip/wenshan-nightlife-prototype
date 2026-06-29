import React from "react";
import { useRouter } from "./router/RouterProvider";
import DiscoveryView from "../features/discovery/DiscoveryView";
import MapView from "../features/map/MapView";
import InvitationView from "../features/invitation/InvitationView";
import StoreDetailView from "../features/store-detail/StoreDetailView";
import GatheringDetailView from "../features/gathering-detail/GatheringDetailView";
import CreateGatheringView from "../features/create-gathering/CreateGatheringView";
import MessagesView from "../features/messages/MessagesView";
import MyCenterView from "../features/my-center/MyCenterView";

const VIEWS = {
  discovery: DiscoveryView,
  map: MapView,
  invitation: InvitationView,
  "store-detail": StoreDetailView,
  "gathering-detail": GatheringDetailView,
  "create-gathering": CreateGatheringView,
  messages: MessagesView,
  my: MyCenterView,
};

export default function RouteOutlet() {
  const { route } = useRouter();
  const View = VIEWS[route.view] || DiscoveryView;
  return <View />;
}
