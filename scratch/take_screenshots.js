import { spawn, execSync } from "child_process";
import fs from "fs";
import path from "path";
import http from "http";

const msedgePath = `"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"`;
const mobileDir = path.resolve("docs/qa/screenshots/mobile");
const themeDir = path.resolve("docs/qa/screenshots/dawn-night");
const devDir = path.resolve("docs/qa/dev");
const baseUrl = "http://127.0.0.1:5173";

for (const dir of [mobileDir, themeDir, devDir]) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function url(search) {
  return `${baseUrl}/${search.startsWith("?") ? search : `?${search}`}`;
}

function runEdgeDump(targetUrl) {
  const cmd = `${msedgePath} --headless --disable-gpu --virtual-time-budget=5000 --dump-dom "${targetUrl}"`;
  return execSync(cmd, { encoding: "utf8" });
}

function runEdgeScreenshot(targetUrl, savePath, width, height) {
  const cmd = `${msedgePath} --headless --disable-gpu --window-size=${width},${height} --virtual-time-budget=5000 --screenshot="${savePath}" "${targetUrl}"`;
  execSync(cmd);
}

function checkServerReady() {
  return new Promise((resolve) => {
    const req = http.get(baseUrl, (res) => {
      resolve(res.statusCode === 200);
    });
    req.on("error", () => resolve(false));
    req.setTimeout(500, () => {
      req.destroy();
      resolve(false);
    });
    req.end();
  });
}

function assertNoDebugConsole(dom, label) {
  if (dom.includes("class=\"demo-console\"") || dom.includes("data-verification-status=")) {
    throw new Error(`${label} should not show Demo console`);
  }
}

async function screenshotSet(items, rootDir, width = 430, height = 932) {
  if (!fs.existsSync(rootDir)) fs.mkdirSync(rootDir, { recursive: true });
  for (const item of items) {
    const savePath = path.join(rootDir, `${item.name}.png`);
    console.log(`- screenshot ${path.relative(process.cwd(), savePath)}`);
    runEdgeScreenshot(item.url, savePath, width, height);
    await wait(220);
  }
}

async function main() {
  let viteProcess = null;

  const shutdownVite = () => {
    if (!viteProcess) return;
    console.log("\nStopping Vite dev server...");
    try {
      execSync(`taskkill /pid ${viteProcess.pid} /t /f`);
      console.log("Vite stopped");
    } catch (err) {
      console.error("Failed to stop server:", err.message);
    }
  };

  try {
    console.log("Cleaning port 5173...");
    try {
      execSync(`powershell -Command "$conn = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue; if ($conn) { $conn | ForEach-Object { Get-Process -Id $_.OwningProcess -ErrorAction SilentlyContinue | Stop-Process -Force } }"`);
      await wait(1000);
    } catch {
      // ignore
    }

    console.log("Starting Vite dev server...");
    viteProcess = spawn("npx.cmd", ["vite", "--port", "5173"], { shell: true });

    let serverReady = false;
    for (let attempts = 0; attempts < 30; attempts += 1) {
      await wait(500);
      if (await checkServerReady()) {
        serverReady = true;
        break;
      }
    }
    if (!serverReady) throw new Error("Vite server startup timed out");
    console.log("Vite ready at 127.0.0.1:5173");

    console.log("\nDOM health checks...");
    const homeDom = runEdgeDump(url(""));
    if (!homeDom.includes("prototype-ready")) {
      throw new Error("prototype-ready marker missing");
    }
    assertNoDebugConsole(homeDom, "default page");
    console.log("- default page ready and debug console hidden");

    const debugDom = runEdgeDump(url("?debug=1"));
    if (!debugDom.includes("class=\"demo-console\"") || !debugDom.includes("data-testid=\"demo-approve-btn\"")) {
      throw new Error("?debug=1 Demo console unavailable");
    }
    console.log("- ?debug=1 Demo console available");

    const themeChecks = [
      { query: "?theme=day", theme: "day", pref: "day" },
      { query: "?theme=night", theme: "night", pref: "night" },
      { query: "?theme=auto", theme: null, pref: "auto" },
    ];
    for (const check of themeChecks) {
      const dom = runEdgeDump(url(check.query));
      if (!dom.includes("prototype-ready")) throw new Error(`${check.query} missing prototype-ready`);
      assertNoDebugConsole(dom, check.query);
      if (check.theme && !dom.includes(`data-theme="${check.theme}"`)) {
        throw new Error(`${check.query} did not resolve data-theme="${check.theme}"`);
      }
      if (!dom.includes(`data-theme-preference="${check.pref}"`)) {
        throw new Error(`${check.query} did not expose data-theme-preference="${check.pref}"`);
      }
      console.log(`- ${check.query} OK`);
    }

    console.log("\nRunning automated click-through verification...");
    const verifyDom = runEdgeDump(url("?autostart=true&fast=true"));
    if (!verifyDom.includes('data-verification-status="passed"')) {
      const match = verifyDom.match(/自动点击验证失败: [^\n]+/);
      if (match) console.error(match[0]);
      throw new Error("automated click-through verification failed");
    }
    console.log("- automated flow passed");

    const legacyNightViews = [
      { name: "discovery", url: url("?theme=night&view=discovery&screenshot=true") },
      { name: "map", url: url("?theme=night&view=map&screenshot=true") },
      { name: "map_selected", url: url("?theme=night&view=map&storeId=store_001&screenshot=true") },
      { name: "invitation_list", url: url("?theme=night&view=invitation&screenshot=true") },
      { name: "store_detail", url: url("?theme=night&view=store-detail&storeId=store_001&screenshot=true") },
      { name: "gathering_detail", url: url("?theme=night&view=gathering-detail&gatheringId=gath_001&screenshot=true") },
      { name: "application_sheet", url: url("?theme=night&view=gathering-detail&gatheringId=gath_001&modal=apply&screenshot=true") },
      { name: "create_gathering", url: url("?theme=night&view=create-gathering&screenshot=true") },
      { name: "messages_empty", url: url("?theme=night&view=messages&screenshot=true") },
      { name: "approved_chat", url: url("?theme=night&fixture=approved-chat&screenshot=true") },
      { name: "block_exit_sheet", url: url("?theme=night&fixture=block-exit&screenshot=true") },
      { name: "my_center", url: url("?theme=night&view=my&screenshot=true") },
    ];
    console.log("\nUpdating legacy 430x932 mobile screenshots in night theme...");
    await screenshotSet(legacyNightViews, mobileDir);

    const dayViews = [
      { name: "discovery", url: url("?theme=day&view=discovery&screenshot=true") },
      { name: "map", url: url("?theme=day&view=map&screenshot=true") },
      { name: "map_selected", url: url("?theme=day&view=map&storeId=store_001&screenshot=true") },
      { name: "store_detail", url: url("?theme=day&view=store-detail&storeId=store_001&screenshot=true") },
      { name: "invitation_list", url: url("?theme=day&view=invitation&screenshot=true") },
      { name: "my_center", url: url("?theme=day&view=my&screenshot=true") },
    ];
    const nightViews = [
      { name: "discovery", url: url("?theme=night&view=discovery&screenshot=true") },
      { name: "map", url: url("?theme=night&view=map&screenshot=true") },
      { name: "map_selected", url: url("?theme=night&view=map&storeId=store_001&screenshot=true") },
      { name: "store_detail", url: url("?theme=night&view=store-detail&storeId=store_001&screenshot=true") },
      { name: "invitation_list", url: url("?theme=night&view=invitation&screenshot=true") },
      { name: "messages_empty", url: url("?theme=night&view=messages&screenshot=true") },
      { name: "approved_chat", url: url("?theme=night&fixture=approved-chat&screenshot=true") },
      { name: "my_center", url: url("?theme=night&view=my&screenshot=true") },
    ];
    console.log("\nCapturing theme QA screenshots...");
    await screenshotSet(dayViews, path.join(themeDir, "day"));
    await screenshotSet(nightViews, path.join(themeDir, "night"));

    console.log("\nCapturing responsive theme evidence...");
    const responsive = [
      { dir: "360", name: "day_discovery", w: 360, h: 800, url: url("?theme=day&view=discovery&fixture=clean") },
      { dir: "360", name: "night_map", w: 360, h: 800, url: url("?theme=night&view=map&fixture=clean") },
      { dir: "390", name: "day_invitation", w: 390, h: 844, url: url("?theme=day&view=invitation&fixture=clean") },
      { dir: "390", name: "night_map_selected", w: 390, h: 844, url: url("?theme=night&view=map&storeId=store_001&fixture=clean") },
      { dir: "430", name: "day_my_center", w: 430, h: 932, url: url("?theme=day&view=my&fixture=clean") },
      { dir: "430", name: "night_approved_chat", w: 430, h: 932, url: url("?theme=night&fixture=approved-chat") },
    ];
    for (const item of responsive) {
      const dir = path.join(themeDir, "responsive", item.dir);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      const savePath = path.join(dir, `${item.name}.png`);
      console.log(`- screenshot ${path.relative(process.cwd(), savePath)} (${item.w}x${item.h})`);
      runEdgeScreenshot(item.url, savePath, item.w, item.h);
      await wait(220);
    }

    const legacyWidths = [
      { name: "map_mobile_360", w: 360, h: 800 },
      { name: "map_mobile_390", w: 390, h: 844 },
      { name: "map_mobile_430", w: 430, h: 932 },
    ];
    for (const item of legacyWidths) {
      const savePath = path.join(mobileDir, `${item.name}.png`);
      runEdgeScreenshot(url("?theme=night&view=map&fixture=clean"), savePath, item.w, item.h);
    }

    console.log("\nCapturing automated verification evidence...");
    runEdgeScreenshot(url("?autostart=true&fast=true"), path.join(devDir, "dev_verification.png"), 820, 900);

    shutdownVite();
    console.log("\nDawn/night visual QA screenshots and automated verification complete.");
  } catch (err) {
    console.error("\nFatal error:", err.message);
    shutdownVite();
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Unhandled error:", err);
  process.exit(1);
});
