import React from "react";

export default function StoreCover({ store }) {
  let overlaySvg = null;
  let bgGradient = "";

  if (store.venueType === "清吧") {
    bgGradient = "linear-gradient(135deg, rgba(30, 27, 75, 0.95) 0%, rgba(99, 10, 80, 0.9) 100%)";
    overlaySvg = (
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="barLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(0, 240, 255, 0.22)" />
            <stop offset="60%" stopColor="rgba(224, 17, 95, 0.12)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#barLight)" />
        {/* 霓虹舞台射灯光影与交错反射线 */}
        <circle cx="20%" cy="30%" r="65" fill="none" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="85%" cy="80%" r="85" fill="none" stroke="rgba(224, 17, 95, 0.2)" strokeWidth="1" />
        <path d="M-10 -10 L200 130 M150 -20 L350 110 M250 -30 L450 100" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="1.5" />
        <path d="M400 -10 L150 130" stroke="rgba(224, 17, 95, 0.04)" strokeWidth="1" />
      </svg>
    );
  } else if (store.venueType === "桌游空间" || store.venueType === "密室") {
    bgGradient = "linear-gradient(135deg, rgba(6, 78, 59, 0.95) 0%, rgba(10, 15, 20, 0.95) 100%)";
    overlaySvg = (
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="coverGrid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1"/>
            <path d="M 0 0 L 16 16" fill="none" stroke="rgba(16, 185, 129, 0.04)" strokeWidth="0.8"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#coverGrid)" />
        {/* 抽象立方几何与魔方折线线稿 */}
        <polygon points="50,20 100,35 80,85 30,70" fill="none" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1.2" />
        <polygon points="100,35 150,25 130,75 80,85" fill="none" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
        <line x1="50" y1="20" x2="80" y2="85" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.8" />
        <line x1="100" y1="35" x2="30" y2="70" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.8" />
      </svg>
    );
  } else if (store.venueType === "KTV") {
    bgGradient = "linear-gradient(135deg, rgba(120, 28, 135, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%)";
    overlaySvg = (
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="ktvGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(224, 17, 95, 0.15)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#ktvGlow)" />
        {/* 声波震动与同心圆声量圈 */}
        <circle cx="50%" cy="50%" r="30" fill="none" stroke="rgba(224, 17, 95, 0.25)" strokeWidth="2" />
        <circle cx="50%" cy="50%" r="55" fill="none" stroke="rgba(0, 240, 255, 0.15)" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="50%" cy="50%" r="80" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
        <path d="M 0 75 Q 40 45 80 85 T 160 65 T 240 85 T 320 55 T 400 75" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1.2" />
        <path d="M 0 85 Q 50 65 100 95 T 200 75 T 300 95 T 400 85" fill="none" stroke="rgba(0, 240, 255, 0.03)" strokeWidth="1" />
      </svg>
    );
  } else if (store.venueType === "特色茶馆") {
    bgGradient = "linear-gradient(135deg, rgba(124, 45, 18, 0.9) 0%, rgba(20, 80, 70, 0.9) 100%)";
    overlaySvg = (
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="coverLattice" width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill="none" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="0.8" />
            <rect x="3" y="3" width="18" height="18" fill="none" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.6" />
            <line x1="0" y1="0" x2="24" y2="24" stroke="rgba(255, 255, 255, 0.01)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#coverLattice)" />
        {/* 特色蜡染山水窗格线稿 */}
        <path d="M 0 90 Q 60 45 120 75 T 240 60 T 360 85 T 430 55 L 430 120 L 0 120 Z" fill="rgba(255, 255, 255, 0.015)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
        <path d="M 0 100 Q 80 65 160 88 T 320 80 T 430 95 L 430 120 L 0 120 Z" fill="rgba(255, 255, 255, 0.01)" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="0.6" />
      </svg>
    );
  } else {
    // 宵夜排档 & 其它
    bgGradient = "linear-gradient(135deg, rgba(185, 28, 28, 0.95) 0%, rgba(120, 60, 10, 0.9) 100%)";
    overlaySvg = (
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="smokeCover" cx="50%" cy="80%" r="60%">
            <stop offset="0%" stopColor="rgba(245, 158, 11, 0.18)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#smokeCover)" />
        {/* 街市灯火建筑几何轮廓线稿 */}
        <path d="M 20 120 L 20 90 L 35 75 L 50 90 L 50 120 M 75 120 L 75 100 L 100 80 L 125 100 L 125 120 M 160 120 L 160 85 L 185 65 L 210 85 L 210 120" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" />
        {/* 抽象霓虹散点星光 */}
        <circle cx="35" cy="60" r="1.5" fill="rgba(245, 158, 11, 0.7)" />
        <circle cx="95" cy="50" r="1" fill="rgba(245, 158, 11, 0.5)" />
        <circle cx="145" cy="65" r="2.0" fill="rgba(245, 158, 11, 0.8)" />
        <circle cx="195" cy="40" r="1.2" fill="rgba(245, 158, 11, 0.4)" />
      </svg>
    );
  }

  return (
    <div style={{
      width: "100%",
      height: "100%",
      background: bgGradient,
      position: "relative",
      overflow: "hidden",
      borderRadius: "inherit"
    }}>
      {overlaySvg}
    </div>
  );
}
