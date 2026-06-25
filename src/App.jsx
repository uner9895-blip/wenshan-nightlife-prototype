import React, { useState, useEffect } from "react";
import { mockStores, mockGatherings, initialApplications, initialMessages } from "./data/mockData";
import BottomNav from "./components/BottomNav";
import DemoConsole from "./components/DemoConsole";

// Views
import DiscoveryView from "./views/DiscoveryView";
import MapView from "./views/MapView";
import StoreDetailView from "./views/StoreDetailView";
import GatheringDetailView from "./views/GatheringDetailView";
import CreateGatheringView from "./views/CreateGatheringView";
import MessagesView from "./views/MessagesView";
import MyCenterView from "./views/MyCenterView";
import InvitationView from "./views/InvitationView";

const getQueryParam = (key) => {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
};

export default function App() {
  const initialView = getQueryParam("view") || "discovery";
  const initialStoreId = getQueryParam("storeId") || null;
  const initialGatheringId = getQueryParam("gatheringId") || null;
  const initialChatId = getQueryParam("activeChatId") || null;
  const isScreenshotMode = getQueryParam("screenshot") === "true";
  const fixture = getQueryParam("fixture") || null;

  // 根据 fixture 机制计算初始路由与会话状态
  const getInitialView = () => {
    if (fixture === "approved-chat" || fixture === "block-exit") {
      return "messages";
    }
    return initialView;
  };

  const getInitialChatId = () => {
    if (fixture === "approved-chat" || fixture === "block-exit") {
      return "gath_001";
    }
    return initialChatId;
  };

  const [currentView, setView] = useState(getInitialView()); 
  const [selectedStoreId, setSelectedStoreId] = useState(initialStoreId);
  const [selectedGatheringId, setSelectedGatheringId] = useState(initialGatheringId);
  const [activeChatId, setActiveChatId] = useState(getInitialChatId());

  // 全局数据状态
  const [stores, setStores] = useState(mockStores);
  const [gatherings, setGatherings] = useState(mockGatherings);
  
  // 夹具状态下的已批准申请注入
  const getInitialApplications = () => {
    if (fixture === "approved-chat" || fixture === "block-exit") {
      return [{
        id: "app_fixture",
        gatheringId: "gath_001",
        applicantId: "current_user",
        applicantName: "体验者(我)",
        applicantAvatar: "male",
        reason: "演示夹具申请",
        status: "approved",
        createdAt: "2026-06-25 07:15:00"
      }];
    }
    return initialApplications; // 默认空数组
  };
  const [applications, setApplications] = useState(getInitialApplications());
  const [messages, setMessages] = useState(initialMessages);
  
  // 收藏与拉黑状态
  const [myFavoriteStoreIds, setMyFavoriteStoreIds] = useState([]);
  const [blockedChatIds, setBlockedChatIds] = useState([]);

  // 返回栈历史（简易回退机制）
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // 如果是截图模式，在 body 上打个标以便 CSS 调整外层背景
    if (isScreenshotMode) {
      document.body.classList.add("screenshot-body");
    } else {
      document.body.classList.remove("screenshot-body");
    }
  }, [isScreenshotMode]);

  useEffect(() => {
    const autostart = getQueryParam("autostart");
    if (autostart === "true") {
      const timer = setTimeout(() => {
        const autoBtn = document.querySelector("[data-testid='auto-verify-btn']");
        if (autoBtn) {
          autoBtn.click();
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []);

  const navigateTo = (view, extraState = {}) => {
    setHistory(prev => [...prev, { view: currentView, storeId: selectedStoreId, gatheringId: selectedGatheringId }]);
    
    if (extraState.storeId !== undefined) setSelectedStoreId(extraState.storeId);
    if (extraState.gatheringId !== undefined) setSelectedGatheringId(extraState.gatheringId);
    
    setView(view);
  };

  const handleBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory(prev => prev.slice(0, -1));
      
      setSelectedStoreId(prev.storeId);
      setSelectedGatheringId(prev.gatheringId);
      setView(prev.view);
    } else {
      setView("discovery");
    }
  };

  const resetData = () => {
    setStores(mockStores);
    setGatherings(mockGatherings);
    setApplications(initialApplications);
    setMessages(initialMessages);
    setMyFavoriteStoreIds([]);
    setBlockedChatIds([]);
    setActiveChatId(null);
    setView("discovery");
    setHistory([]);
  };

  const toggleFavorite = (storeId) => {
    setMyFavoriteStoreIds(prev => 
      prev.includes(storeId) ? prev.filter(id => id !== storeId) : [...prev, storeId]
    );
  };

  const renderView = () => {
    switch (currentView) {
      case "discovery":
        return (
          <DiscoveryView 
            stores={stores}
            gatherings={gatherings}
            onStoreSelect={(id) => navigateTo("store-detail", { storeId: id })}
            onViewChange={(v) => navigateTo(v)}
          />
        );
      case "map":
        return (
          <MapView 
            stores={stores}
            onStoreSelect={(id) => navigateTo("store-detail", { storeId: id })}
          />
        );
      case "invitation":
        return (
          <InvitationView 
            gatherings={gatherings}
            onGatheringSelect={(id) => navigateTo("gathering-detail", { gatheringId: id })}
            onViewChange={(v) => navigateTo(v)}
          />
        );
      case "store-detail":
        return (
          <StoreDetailView 
            storeId={selectedStoreId}
            stores={stores}
            gatherings={gatherings}
            myFavoriteStoreIds={myFavoriteStoreIds}
            toggleFavorite={toggleFavorite}
            onGatheringSelect={(id) => navigateTo("gathering-detail", { gatheringId: id })}
            onViewChange={(v) => navigateTo(v)}
            onBack={handleBack}
          />
        );
      case "gathering-detail":
        return (
          <GatheringDetailView 
            gatheringId={selectedGatheringId}
            gatherings={gatherings}
            applications={applications}
            setApplications={setApplications}
            onBack={handleBack}
            setView={(v) => navigateTo(v)}
          />
        );
      case "create-gathering":
        return (
          <CreateGatheringView 
            storeId={selectedStoreId}
            stores={stores}
            setGatherings={setGatherings}
            onBack={handleBack}
          />
        );
      case "messages":
        return (
          <MessagesView 
            applications={applications}
            gatherings={gatherings}
            messages={messages}
            setMessages={setMessages}
            activeChatId={activeChatId}
            setActiveChatId={setActiveChatId}
            blockedChatIds={blockedChatIds}
            setBlockedChatIds={setBlockedChatIds}
          />
        );
      case "my":
        return (
          <MyCenterView 
            applications={applications}
            gatherings={gatherings}
            stores={stores}
            myFavoriteStoreIds={myFavoriteStoreIds}
            onStoreSelect={(id) => navigateTo("store-detail", { storeId: id })}
            onGatheringSelect={(id) => navigateTo("gathering-detail", { gatheringId: id })}
          />
        );
      default:
        return <DiscoveryView stores={stores} gatherings={gatherings} />;
    }
  };

  const shouldRenderDefaultHeader = () => {
    if (activeChatId) return false;
    return ["discovery", "map", "invitation", "messages", "my"].includes(currentView);
  };

  const getDefaultHeaderTitle = () => {
    switch (currentView) {
      case "discovery": return "今晚克哪点？";
      case "map": return "夜行地图";
      case "invitation": return "今晚有局";
      case "messages": return "活动协调";
      case "my": return "我的夜行";
      default: return "夜行文山";
    }
  };

  return (
    <div data-testid="prototype-ready" style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: isScreenshotMode ? 0 : "20px 0" }}>
      {/* 手机端预览容器 */}
      <div className={`app-container ${isScreenshotMode ? "screenshot-mode" : ""}`}>
        {/* 默认标题栏 */}
        {shouldRenderDefaultHeader() && (
          <header className="app-header">
            <span className="app-header-title">{getDefaultHeaderTitle()}</span>
            <span style={{ fontSize: "11px", color: "rgba(255, 179, 0, 0.8)", border: "1px solid rgba(255, 179, 0, 0.3)", background: "rgba(255, 179, 0, 0.08)", padding: "2px 6px", borderRadius: "4px", whiteSpace: "nowrap" }}>
              演示数据 · 信息待核验
            </span>
          </header>
        )}

        {/* 视图渲染区 */}
        {renderView()}

        {/* 喀斯特连绵山势轮廓 SVG 极淡线稿 */}
        <svg className="karst-mountain-line" viewBox="0 0 430 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,80 Q30,55 60,75 T120,65 T180,80 T240,60 T300,75 T360,55 T430,70 L430,100 L0,100 Z" fill="rgba(26, 54, 93, 0.05)" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="1.2"/>
        </svg>

        {/* 底部导航 (若在聊天会话中会自动隐藏) */}
        <BottomNav 
          currentView={currentView}
          onViewChange={(v) => {
            setHistory([]);
            setView(v);
          }}
          activeChatId={activeChatId}
        />
      </div>

      {/* 电脑端预览外部的 Demo 控制台 (截图模式下绝对隐藏) */}
      {!isScreenshotMode && (
        <DemoConsole 
          applications={applications}
          setApplications={setApplications}
          gatherings={gatherings}
          setGatherings={setGatherings}
          setView={(v) => {
            setHistory([]);
            setView(v);
          }}
          setSelectedStoreId={setSelectedStoreId}
          setSelectedGatheringId={setSelectedGatheringId}
          setActiveChatId={setActiveChatId}
          resetData={resetData}
          messages={messages}
          setMessages={setMessages}
        />
      )}
    </div>
  );
}
