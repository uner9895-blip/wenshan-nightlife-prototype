import { spawn, execSync } from "child_process";
import fs from "fs";
import path from "path";
import http from "http";

const msedgePath = `"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"`;
const mobileDir = path.resolve("docs/qa/screenshots/mobile");
const devDir = path.resolve("docs/qa/dev");

// 确保目录存在
if (!fs.existsSync(mobileDir)) {
  fs.mkdirSync(mobileDir, { recursive: true });
}
if (!fs.existsSync(devDir)) {
  fs.mkdirSync(devDir, { recursive: true });
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function checkServerReady() {
  return new Promise((resolve) => {
    const req = http.get("http://127.0.0.1:5173", (res) => {
      if (res.statusCode === 200) {
        resolve(true);
      } else {
        resolve(false);
      }
    });
    req.on('error', () => {
      resolve(false);
    });
    req.setTimeout(500, () => {
      req.destroy();
      resolve(false);
    });
    req.end();
  });
}

async function main() {
  let viteProcess = null;

  const shutdownVite = () => {
    if (viteProcess) {
      console.log("\n🛑 关闭 Vite 开发服务器...");
      try {
        execSync(`taskkill /pid ${viteProcess.pid} /t /f`);
        console.log("✓ Vite 开发服务器已关闭");
      } catch (err) {
        console.error("关闭服务器时发生异常:", err.message);
      }
    }
  };

  try {
    // 1. 杀掉旧端口占用
    console.log("🧹 正在清理 5173 端口的残留进程...");
    try {
      execSync(`powershell -Command "$conn = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue; if ($conn) { $conn | ForEach-Object { Get-Process -Id $_.OwningProcess -ErrorAction SilentlyContinue | Stop-Process -Force } }"`);
      await wait(1000);
    } catch {
      // 忽略错误
    }

    // 2. 启动 Vite 开发服务器
    console.log("🚀 启动 Vite 开发服务器...");
    viteProcess = spawn("npx.cmd", ["vite", "--port", "5173"], {
      shell: true
    });

    // 轮询检测服务器是否就绪
    let attempts = 0;
    let serverReady = false;
    while (attempts < 30) {
      await wait(500);
      const ready = await checkServerReady();
      if (ready) {
        console.log("✓ Vite 服务器已就绪 (127.0.0.1:5173)");
        serverReady = true;
        break;
      }
      attempts++;
    }

    if (!serverReady) {
      throw new Error("Vite 服务器启动超时！");
    }

    // 3. 检查页面是否包含 prototype-ready
    console.log("\n🔍 正在进行页面健康度 DOM 检查 (验证 prototype-ready)...");
    const checkDomCmd = `${msedgePath} --headless --disable-gpu --virtual-time-budget=5000 --dump-dom "http://127.0.0.1:5173/"`;
    const homeDom = execSync(checkDomCmd, { encoding: "utf8" });
    if (!homeDom.includes("prototype-ready")) {
      throw new Error("页面健康检查失败：DOM 中未检测到 prototype-ready 属性标志！");
    }
    if (homeDom.includes("class=\"demo-console\"") || homeDom.includes("data-verification-status=")) {
      throw new Error("默认页面错误显示 Demo 调试控制台！");
    }
    console.log("✓ 页面加载正常，已找到 prototype-ready 标志。");
    console.log("✓ 默认页面未显示 Demo 调试控制台。");

    console.log("\n🔍 正在验证 ?debug=1 调试台可用...");
    const debugDomCmd = `${msedgePath} --headless --disable-gpu --virtual-time-budget=5000 --dump-dom "http://127.0.0.1:5173/?debug=1"`;
    const debugDom = execSync(debugDomCmd, { encoding: "utf8" });
    if (!debugDom.includes("class=\"demo-console\"") || !debugDom.includes("data-testid=\"demo-approve-btn\"")) {
      throw new Error("?debug=1 调试台不可用！");
    }
    console.log("✓ ?debug=1 调试台可用。");

    // 4. 运行并等待自动点击验证流，验证 data-verification-status="passed"
    console.log("\n⚙️ 正在执行自动化点击流 DOM 状态审计 (等待 verification-status=\"passed\")...");
    const verifyDomCmd = `${msedgePath} --headless --disable-gpu --virtual-time-budget=5000 --dump-dom "http://127.0.0.1:5173/?autostart=true&fast=true"`;
    const verifyDom = execSync(verifyDomCmd, { encoding: "utf8" });
    
    if (!verifyDom.includes('data-verification-status="passed"')) {
      // 提取出错误日志（如果有的话）以方便定位
      console.error("\n--- DOM 错误状态片段 ---");
      const match = verifyDom.match(/❌ 自动点击验证失败: [^\n]+/);
      if (match) {
        console.error(match[0]);
      } else {
        console.error("DOM 中未检测到 data-verification-status=\"passed\" 且状态可能为 running, idle 或 failed。");
      }
      throw new Error("自动化链路可信验证失败，拒绝生成交付报告！");
    }
    console.log("✓ 自动化测试流审计通过：成功检测到 data-verification-status=\"passed\"！");

    // 5. 发布截图列表，全部使用 127.0.0.1，启用 screenshot=true，且带上 --virtual-time-budget=5000
    const mobileViews = [
      { name: "discovery", url: "http://127.0.0.1:5173/?view=discovery&screenshot=true" },
      { name: "map", url: "http://127.0.0.1:5173/?view=map&screenshot=true" },
      { name: "map_selected", url: "http://127.0.0.1:5173/?view=map&storeId=store_001&screenshot=true" },
      { name: "invitation_list", url: "http://127.0.0.1:5173/?view=invitation&screenshot=true" },
      { name: "store_detail", url: "http://127.0.0.1:5173/?view=store-detail&storeId=store_001&screenshot=true" },
      { name: "gathering_detail", url: "http://127.0.0.1:5173/?view=gathering-detail&gatheringId=gath_001&screenshot=true" },
      { name: "application_sheet", url: "http://127.0.0.1:5173/?view=gathering-detail&gatheringId=gath_001&modal=apply&screenshot=true" },
      { name: "create_gathering", url: "http://127.0.0.1:5173/?view=create-gathering&screenshot=true" },
      { name: "messages_empty", url: "http://127.0.0.1:5173/?view=messages&screenshot=true" },
      { name: "approved_chat", url: "http://127.0.0.1:5173/?fixture=approved-chat&screenshot=true" },
      { name: "block_exit_sheet", url: "http://127.0.0.1:5173/?fixture=block-exit&screenshot=true" },
      { name: "my_center", url: "http://127.0.0.1:5173/?view=my&screenshot=true" }
    ];

    console.log("\n📸 开始截取 0.2 移动端产品截图 (430x932)...");
    for (const view of mobileViews) {
      const savePath = path.join(mobileDir, `${view.name}.png`);
      const cmd = `${msedgePath} --headless --disable-gpu --window-size=430,932 --virtual-time-budget=5000 --screenshot="${savePath}" "${view.url}"`;
      console.log(`- 正在截取 [${view.name}].png`);
      execSync(cmd);
      await wait(300); // 稍微延时防止资源竞态
    }

    // 5b. 手机真实视口多宽度验证截图：不带 screenshot=true，以真实窗口宽度铺满。
    // fixture=clean 只用于旁路 localStorage，避免上次演示污染截图。
    console.log("\n📱 截取 360 / 390 / 430 手机真实视口核心页面截图...");
    const responsiveWidths = [
      { name: "360", w: 360, h: 800 },
      { name: "390", w: 390, h: 844 },
      { name: "430", w: 430, h: 932 }
    ];
    const responsiveViews = [
      { name: "discovery", url: "http://127.0.0.1:5173/?view=discovery&fixture=clean" },
      { name: "map", url: "http://127.0.0.1:5173/?view=map&fixture=clean" },
      { name: "store_detail", url: "http://127.0.0.1:5173/?view=store-detail&storeId=store_001&fixture=clean" },
      { name: "invitation_list", url: "http://127.0.0.1:5173/?view=invitation&fixture=clean" },
      { name: "gathering_detail", url: "http://127.0.0.1:5173/?view=gathering-detail&gatheringId=gath_001&fixture=clean" },
      { name: "messages_empty", url: "http://127.0.0.1:5173/?view=messages&fixture=clean" },
      { name: "my_center", url: "http://127.0.0.1:5173/?view=my&fixture=clean" }
    ];
    for (const width of responsiveWidths) {
      const widthDir = path.join(mobileDir, width.name);
      if (!fs.existsSync(widthDir)) {
        fs.mkdirSync(widthDir, { recursive: true });
      }
      for (const view of responsiveViews) {
        const savePath = path.join(widthDir, `${view.name}.png`);
        const cmd = `${msedgePath} --headless --disable-gpu --window-size=${width.w},${width.h} --virtual-time-budget=5000 --screenshot="${savePath}" "${view.url}"`;
        console.log(`- 正在截取 [${width.name}/${view.name}].png (${width.w}x${width.h})`);
        execSync(cmd);
        await wait(200);
      }
    }

    // 保留既有地图窄屏命名，方便历史报告和本次验收引用。
    const legacyMapTargets = [
      { name: "map_mobile_360", w: 360, h: 800 },
      { name: "map_mobile_390", w: 390, h: 844 },
      { name: "map_mobile_430", w: 430, h: 932 }
    ];
    for (const t of legacyMapTargets) {
      const savePath = path.join(mobileDir, `${t.name}.png`);
      const url = "http://127.0.0.1:5173/?view=map&fixture=clean";
      const cmd = `${msedgePath} --headless --disable-gpu --window-size=${t.w},${t.h} --virtual-time-budget=5000 --screenshot="${savePath}" "${url}"`;
      console.log(`- 正在截取 [${t.name}].png (${t.w}x${t.h} 真实视口)`);
      execSync(cmd);
      await wait(200);
    }

    // 6. 开发者控制台日志自动验证截图 (dev_verification.png)
    console.log("\n🚀 开始截取开发者验证证据截图 (820x900)...");
    const verifyUrl = "http://127.0.0.1:5173/?autostart=true&fast=true";
    const verifySavePath = path.join(devDir, "dev_verification.png");
    const verifyCmd = `${msedgePath} --headless --disable-gpu --window-size=820,900 --virtual-time-budget=5000 --screenshot="${verifySavePath}" "${verifyUrl}"`;
    
    execSync(verifyCmd);
    console.log(`✓ 自动验证控制台截图已保存至: docs/qa/dev/dev_verification.png`);

    // 7. 关闭服务
    shutdownVite();

    console.log("\n✨ 0.2 原型截图整理与验证全部完成！");
  } catch (err) {
    console.error("\n❌ 执行过程中发生致命错误:", err.message);
    shutdownVite();
    process.exit(1);
  }
}

main().catch(err => {
  console.error("未捕获的异常:", err);
  process.exit(1);
});
