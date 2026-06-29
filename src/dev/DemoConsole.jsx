import React, { useState } from "react";
import { useData } from "../state/DataContext";
import { useSocial } from "../state/SocialContext";
import { useRouter } from "../app/router/RouterProvider";

/**
 * 调试控制台（挂载与否由 App.jsx 决定）。
 * 默认本地浏览不挂载；仅 ?debug=1（含 GitHub Pages 生产构建，供手机演示审批）
 * 或自动化 ?autostart=true 时挂载；截图模式永不挂载。
 * 承载截图脚本依赖的自动化链路验证与模拟审批；下沉到 dev/，不进产品界面。
 */
export default function DemoConsole() {
  const { gatherings, resetUserData } = useData();
  const { applications, approveFirstPending, rejectFirstPending, reset } = useSocial();
  const { navigate, switchTab } = useRouter();
  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState("idle");

  const addLog = (msg) => setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);

  const handleApprove = () => {
    const pending = applications.find((a) => a.status === "pending");
    if (!pending) return addLog("未找到待审批的申请。");
    approveFirstPending();
    addLog(`已模拟局主同意：${pending.applicantName} 加入「${gatherings.find((g) => g.id === pending.gatheringId)?.title || ""}」`);
  };

  const handleReject = () => {
    const pending = applications.find((a) => a.status === "pending");
    if (!pending) return addLog("未找到待审批的申请。");
    rejectFirstPending();
    addLog(`已模拟局主拒绝：${pending.applicantName}`);
  };

  const handleReset = () => {
    reset();
    resetUserData(); // 清空本地持久化并重新加载干净 mock（内部已 reload）
    switchTab("discovery");
    setLogs([]);
    setStatus("idle");
  };

  const handleAutoVerify = async () => {
    setLogs([]);
    setStatus("running");
    addLog("开始 0.2 核心链路 UI 自动验证…");

    const isFast = new URLSearchParams(window.location.search).get("fast") === "true";
    const delay = (ms) => new Promise((r) => setTimeout(r, isFast ? 50 : ms));

    const nativeSet = (el, value, isTextarea = false) => {
      const proto = isTextarea ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
      setter.call(el, value);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    };

    const waitFor = async (selector, label, timeout = 3000) => {
      let elapsed = 0;
      while (elapsed < timeout) {
        const el = document.querySelector(selector);
        if (el) return el;
        await delay(100);
        elapsed += 100;
      }
      throw new Error(`等待${label}超时 (${selector})`);
    };

    const waitForMessage = async (text, timeout = 3000) => {
      let elapsed = 0;
      while (elapsed < timeout) {
        const found = Array.from(document.querySelectorAll("[data-testid='chat-message']")).some((m) =>
          m.textContent.includes(text)
        );
        if (found) return;
        await delay(100);
        elapsed += 100;
      }
      throw new Error(`等待消息渲染超时：「${text}」`);
    };

    try {
      navigate("discovery");
      addLog("步骤 1/12: 进入发现首页");
      await delay(600);

      (await waitFor("[data-testid='store-card-0']", "门店卡片")).click();
      addLog("步骤 2/12: 点击门店进入详情");
      await delay(600);

      (await waitFor("[data-testid='gathering-card-0']", "组局卡片")).click();
      addLog("步骤 3/12: 点击组局进入详情");
      await delay(600);

      (await waitFor("[data-testid='apply-btn']", "申请加入按钮")).click();
      addLog("步骤 4/12: 点击申请加入弹窗");
      await delay(600);

      const reason = await waitFor("[data-testid='apply-reason']", "申请理由");
      nativeSet(reason, "我喜欢民谣，也认可不劝酒、预算透明和公共区域见面的约定。", true);
      await delay(400);

      (await waitFor("[data-testid='submit-apply-btn']", "提交申请")).click();
      addLog("步骤 5/12: 提交加入申请");

      await waitFor("[data-testid='application-pending']", "pending 状态");
      addLog("步骤 6/12: 验证申请 pending");
      await delay(600);

      (await waitFor("[data-testid='demo-approve-btn']", "模拟同意按钮")).click();
      addLog("步骤 7/12: 模拟局主同意");

      await waitFor("[data-testid='application-approved']", "approved 状态");
      addLog("步骤 8/12: 验证申请 approved");
      await delay(600);

      (await waitFor("[data-testid='nav-messages']", "消息 Tab")).click();
      addLog("步骤 9/12: 切换至消息列表");
      await delay(600);

      (await waitFor("[data-testid='chat-item-gath_001']", "会话入口")).click();
      addLog("步骤 10/12: 进入协调会话");
      await delay(600);

      const input = await waitFor("[data-testid='chat-input']", "聊天输入框");
      nativeSet(input, "我已到达门店公共区域，在右手边卡座。");
      await delay(300);
      (await waitFor("[data-testid='chat-send-btn']", "发送按钮")).click();
      addLog("步骤 11/12: 发送协调文本");

      await waitForMessage("我已到达门店公共区域，在右手边卡座。");
      addLog("验证: 消息已渲染");
      await delay(600);

      (await waitFor("[data-testid='chat-safety-btn']", "安全操作")).click();
      addLog("步骤 12/12: 拉黑并退出");
      await delay(400);
      (await waitFor("[data-testid='confirm-leave-btn']", "确认拉黑退出")).click();
      await delay(800);

      let gone = false;
      let elapsed = 0;
      while (elapsed < 2000) {
        if (!document.querySelector("[data-testid='chat-item-gath_001']")) {
          gone = true;
          break;
        }
        await delay(100);
        elapsed += 100;
      }
      if (!gone) throw new Error("拉黑后会话入口未移除");

      addLog("自动化链路验证通过：12/12");
      setStatus("passed");
    } catch (err) {
      addLog(`验证失败: ${err.message}`);
      setStatus("failed");
    }
  };

  return (
    <div data-verification-status={status} className="demo-console">
      <h3 style={{ fontSize: "var(--fs-body)", fontWeight: 600, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span>Demo 调试控制台</span>
        <span style={{ fontSize: 10, background: "rgba(255,255,255,0.08)", padding: "2px 6px", borderRadius: 4 }}>?debug=1</span>
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
        <button className="btn btn--secondary" data-testid="demo-approve-btn" style={{ padding: 8 }} onClick={handleApprove}>
          同意加入申请（模拟局主）
        </button>
        <button className="btn btn--secondary" style={{ padding: 8 }} onClick={handleReject}>
          拒绝加入申请（模拟局主）
        </button>
        <button className="btn btn--primary" data-testid="auto-verify-btn" style={{ padding: 8 }} onClick={handleAutoVerify}>
          启动自动化链路验证
        </button>
        <button className="btn btn--danger" style={{ padding: 8 }} onClick={handleReset}>
          重置所有演示数据
        </button>
      </div>
      <div style={{ borderTop: "1px solid var(--border)", paddingTop: 12 }}>
        <h4 style={{ fontSize: 12, fontWeight: 500, marginBottom: 6 }}>运行日志：</h4>
        <div style={{ height: 160, overflowY: "auto", background: "rgba(0,0,0,0.3)", borderRadius: 8, padding: 8, fontSize: 11, fontFamily: "monospace", color: "#34d399", lineHeight: 1.4 }}>
          {logs.length === 0 ? <span style={{ color: "var(--text-muted)" }}>等待操作…</span> : logs.map((l, i) => <div key={i}>{l}</div>)}
        </div>
      </div>
    </div>
  );
}
