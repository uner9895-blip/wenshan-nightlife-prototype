# 确保目标存放目录 reviews 存在
New-Item -ItemType Directory -Force -Path "review"

# 创建临时目录
$tempDir = "review/0.1.5_visual_final_bundle"
if (Test-Path $tempDir) { Remove-Item -Recurse -Force $tempDir }
New-Item -ItemType Directory -Force -Path $tempDir

# 定义要复制的文件相对路径列表
$files = @(
  "AGENTS.md",
  "CLAUDE.md",
  ".gitignore",
  "package.json",
  "package-lock.json",
  "vite.config.js",
  "index.html",
  "README_REVIEW.md",
  "FILE_MANIFEST.md",
  "src/main.jsx",
  "src/App.jsx",
  "src/index.css",
  "src/data/mockData.js",
  "src/components/BottomNav.jsx",
  "src/components/Modal.jsx",
  "src/components/DemoConsole.jsx",
  "src/components/StoreCover.jsx",
  "src/views/DiscoveryView.jsx",
  "src/views/MapView.jsx",
  "src/views/InvitationView.jsx",
  "src/views/StoreDetailView.jsx",
  "src/views/CreateGatheringView.jsx",
  "src/views/GatheringDetailView.jsx",
  "src/views/MessagesView.jsx",
  "src/views/MyCenterView.jsx",
  "scratch/take_screenshots.js",
  "docs/UI_VISUAL_MASTER_SPEC_v1.md",
  "docs/DECISION_LOG.md",
  "docs/qa/0.1.5-visual-walkthrough.md",
  "docs/qa/screenshots/mobile/discovery.png",
  "docs/qa/screenshots/mobile/map.png",
  "docs/qa/screenshots/mobile/invitation_list.png",
  "docs/qa/screenshots/mobile/store_detail.png",
  "docs/qa/screenshots/mobile/gathering_detail.png",
  "docs/qa/screenshots/mobile/application_sheet.png",
  "docs/qa/screenshots/mobile/create_gathering.png",
  "docs/qa/screenshots/mobile/approved_chat.png",
  "docs/qa/screenshots/mobile/block_exit_sheet.png",
  "docs/qa/screenshots/mobile/my_center.png",
  "docs/qa/dev/dev_verification.png"
)

# 逐个复制代码文件与资源
foreach ($f in $files) {
  $destFile = Join-Path $tempDir $f
  $parentDir = Split-Path $destFile -Parent
  if (!(Test-Path $parentDir)) {
    New-Item -ItemType Directory -Force -Path $parentDir
  }
  Copy-Item -Path $f -Destination $destFile -Force
}

# 压缩临时目录
$zipPath = "review/0.1.5_visual_final_bundle.zip"
if (Test-Path $zipPath) { Remove-Item -Force $zipPath }
Compress-Archive -Path "$tempDir/*" -DestinationPath $zipPath -Force

# 清理临时工作目录
Remove-Item -Recurse -Force $tempDir

Write-Output "✓ 0.1.5_visual_final_bundle.zip 已成功打包生成！"
