import React, { useState } from "react";

export default function DemoConsole({ 
  applications, 
  setApplications, 
  gatherings, 
  setGatherings, 
  setView, 
  setSelectedStoreId, 
  setSelectedGatheringId, 
  setActiveChatId, 
  resetData,
  messages,
  setMessages
}) {
  const [logs, setLogs] = useState([]);
  const [verificationStatus, setVerificationStatus] = useState("idle");

  // 只在开发环境渲染
  if (!import.meta.env.DEV) return null;

  const addLog = (msg) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const handleApprove = () => {
    const pendingApp = applications.find(a => a.status === "pending");
    if (!pendingApp) {
      addLog("未找到待审批的申请。");
      return;
    }
    // 同意申请
    setApplications(prev => 
      prev.map(a => a.id === pendingApp.id ? { ...a, status: "approved" } : a)
    );
    addLog(`已模拟局主同意申请: ${pendingApp.applicantName} 申请加入「${gatherings.find(g => g.id === pendingApp.gatheringId)?.title}」`);
  };

  const handleReject = () => {
    const pendingApp = applications.find(a => a.status === "pending");
    if (!pendingApp) {
      addLog("未找到待审批的申请。");
      return;
    }
    // 拒绝申请
    setApplications(prev => 
      prev.map(a => a.id === pendingApp.id ? { ...a, status: "rejected" } : a)
    );
    addLog(`已模拟局主拒绝申请: ${pendingApp.applicantName}`);
  };

  const handleReset = () => {
    resetData();
    setLogs([]);
    setVerificationStatus("idle");
    addLog("演示数据已重置为初始状态。");
  };

  // 核心：自动点击流程验证 (真实 DOM 点击与模拟审批验证)
  const handleAutoVerify = async () => {
    setLogs([]);
    setVerificationStatus("running");
    addLog("开始 0.1.5 核心链路 UI 自动验证...");
    
    const isFast = new URLSearchParams(window.location.search).get("fast") === "true";
    const delay = (ms) => new Promise(r => setTimeout(r, isFast ? 50 : ms));

    // React 受控组件原生赋值 helper
    const nativeSetValue = (element, value, isTextarea = false) => {
      const prototype = isTextarea ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
      const valueSetter = Object.getOwnPropertyDescriptor(prototype, "value").set;
      valueSetter.call(element, value);
      element.dispatchEvent(new Event('input', { bubbles: true }));
      element.dispatchEvent(new Event('change', { bubbles: true }));
    };

    const waitForElement = async (selector, label, timeout = 3000) => {
      const interval = 100;
      let elapsed = 0;
      while (elapsed < timeout) {
        const el = document.querySelector(selector);
        if (el) return el;
        await delay(interval);
        elapsed += interval;
      }
      throw new Error(`等待${label}超时 (${selector})`);
    };

    const waitForMessage = async (text, timeout = 3000) => {
      const interval = 100;
      let elapsed = 0;
      while (elapsed < timeout) {
        const messages = Array.from(document.querySelectorAll("[data-testid='chat-message']"));
        if (messages.some(m => m.textContent.includes(text))) return;
        await delay(interval);
        elapsed += interval;
      }
      throw new Error(`等待消息在 DOM 中渲染超时: 「${text}」`);
    };
    
    try {
      // 1. 回到发现页
      setView("discovery");
      addLog("步骤 1/12: 进入发现首页");
      await delay(800);

      // 2. 点击第一个门店卡片
      const storeCard = await waitForElement("[data-testid='store-card-0']", "第一个门店卡片");
      storeCard.click();
      addLog("步骤 2/12: 自动点击门店进入详情");
      await delay(800);

      // 3. 点击第一个组局卡片
      const gatheringCard = await waitForElement("[data-testid='gathering-card-0']", "第一个组局卡片");
      gatheringCard.click();
      addLog("步骤 3/12: 自动点击组局活动进入详情");
      await delay(800);

      // 4. 点击申请加入按钮
      const applyBtn = await waitForElement("[data-testid='apply-btn']", "「申请加入」按钮");
      applyBtn.click();
      addLog("步骤 4/12: 自动点击申请加入弹出弹窗");
      await delay(800);

      // 填写申请理由 (修复：required 输入)
      const applyReasonTextarea = await waitForElement("[data-testid='apply-reason']", "申请理由文本域");
      nativeSetValue(applyReasonTextarea, "我喜欢民谣，也认可不劝酒、预算透明和公共区域见面的活动约定。", true);
      addLog("填写申请理由: 我喜欢民谣, 约定公共区域见面");
      await delay(600);

      // 5. 点击提交申请
      const submitApplyBtn = await waitForElement("[data-testid='submit-apply-btn']", "提交申请按钮");
      submitApplyBtn.click();
      addLog("步骤 5/12: 自动提交加入申请");
      
      // 等待并验证 pending 状态出现
      await waitForElement("[data-testid='application-pending']", "申请中的 pending 状态标签");
      addLog("步骤 6/12: 验证申请呈 pending 状态");
      await delay(800);

      // 6. 模拟局主审批同意 (通过触发 DOM 按钮点击，修复：不得直接调用 handleApprove)
      const approveBtn = await waitForElement("[data-testid='demo-approve-btn']", "模拟同意按钮");
      approveBtn.click();
      addLog("步骤 7/12: 模拟点击同意申请按钮");

      // 等待 approved 状态在 DOM 中更新
      await waitForElement("[data-testid='application-approved']", "已同意的 approved 状态标签");
      addLog("步骤 8/12: 验证申请呈 approved 状态");
      await delay(800);

      // 7. 点击底部消息 Tab
      const messageTab = await waitForElement("[data-testid='nav-messages']", "消息导航 Tab");
      messageTab.click();
      addLog("步骤 9/12: 自动切换至消息列表页");
      await delay(800);

      // 8. 点击刚生成的讨论组会话
      const chatItem = await waitForElement("[data-testid='chat-item-gath_001']", "新创建 of 会话入口");
      chatItem.click();
      addLog("步骤 10/12: 进入活动协调讨论组会话");
      await delay(800);

      // 9. 模拟聊天消息发送与回复 (使用原生受控赋值)
      const textInput = await waitForElement("[data-testid='chat-input']", "聊天输入框");
      nativeSetValue(textInput, "我已到达门店公共区域，在右手边卡座。");
      await delay(300);

      const sendBtn = await waitForElement("[data-testid='chat-send-btn']", "聊天发送按钮");
      sendBtn.click();
      addLog("步骤 11/12: 自动发送协调会话文本");
      
      // 必须等待新消息真正出现在 DOM 中
      await waitForMessage("我已到达门店公共区域，在右手边卡座。");
      addLog("验证: 已发送消息在 DOM 中正确渲染");
      await delay(800);

      // 10. 触发拉黑退出
      const safetyActionBtn = await waitForElement("[data-testid='chat-safety-btn']", "「安全操作」按钮");
      safetyActionBtn.click();
      addLog("步骤 12/12: 自动点击安全操作拉黑并退出");
      await delay(600);

      const confirmLeaveBtn = await waitForElement("[data-testid='confirm-leave-btn']", "确认拉黑退出按钮");
      confirmLeaveBtn.click();
      addLog("确认拉黑并退出会话, 退出到会话列表");
      await delay(1000);

      // 11. 验证会话入口是否消失
      let chatGone = false;
      let checkElapsed = 0;
      while (checkElapsed < 2000) {
        const chatItemCheck = document.querySelector("[data-testid='chat-item-gath_001']");
        if (!chatItemCheck) {
          chatGone = true;
          break;
        }
        await delay(100);
        checkElapsed += 100;
      }
      if (!chatGone) {
        throw new Error("验证失败：拉黑后会话入口未从消息列表移除");
      }
      
      addLog("自动化点击流程验证通过, 共 12 / 12 步完成");
      setVerificationStatus("passed");
    } catch (err) {
      addLog(`验证失败: ${err.message}`);
      setVerificationStatus("failed");
    }
  };

  return (
    <div data-verification-status={verificationStatus} className="demo-console-outer">
      <h3 style={{ fontSize: "15px", fontWeight: "600", marginBottom: "12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span>Demo 调试控制台</span>
        <span style={{ fontSize: "10px", background: "rgba(255,255,255,0.08)", padding: "2px 6px", borderRadius: "4px" }}>仅开发可见</span>
      </h3>
      
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
        <button className="btn btn-secondary" data-testid="demo-approve-btn" style={{ padding: "8px", fontSize: "12px", margin: 0 }} onClick={handleApprove}>
          同意加入申请 (模拟局主)
        </button>
        <button className="btn btn-secondary" style={{ padding: "8px", fontSize: "12px", margin: 0 }} onClick={handleReject}>
          拒绝加入申请 (模拟局主)
        </button>
        <button className="btn btn-primary" data-testid="auto-verify-btn" style={{ padding: "8px", fontSize: "12px", margin: 0 }} onClick={handleAutoVerify}>
          启动自动化链路验证
        </button>
        <button className="btn btn-danger" style={{ padding: "8px", fontSize: "12px", margin: 0 }} onClick={handleReset}>
          重置所有演示数据
        </button>
      </div>

      <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "12px" }}>
        <h4 style={{ fontSize: "12px", fontWeight: "500", marginBottom: "6px" }}>运行日志：</h4>
        <div style={{ 
          height: "180px", 
          overflowY: "auto", 
          background: "rgba(0,0,0,0.3)", 
          borderRadius: "8px", 
          padding: "8px", 
          fontSize: "11px", 
          fontFamily: "monospace", 
          color: "#34d399",
          lineHeight: "1.4"
        }}>
          {logs.length === 0 ? (
            <span style={{ color: "var(--text-muted)" }}>等待操作...</span>
          ) : (
            logs.map((log, i) => <div key={i} style={{ marginBottom: "4px" }}>{log}</div>)
          )}
        </div>
      </div>
    </div>
  );
}
