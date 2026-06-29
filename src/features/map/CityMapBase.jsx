import React from "react";

/**
 * 城市地基（city map texture 资源槽位）。
 * 克制的街区 / 道路 / 水系 / 山线抽象结构，不是赛博网格、不发光、不扫描。
 * 纯展示层，不拦截点击。后续 Codex 可整层替换为正式 city-map texture，接口不变。
 */
export default function CityMapBase() {
  return (
    <svg
      className="mock-map__ground"
      viewBox="0 0 430 780"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="430" height="780" fill="var(--map-ground)" />

      {/* 商圈区块（柔和圆角，低对比，区别于霓虹网格） */}
      <g fill="var(--map-block)">
        <rect x="24" y="84" width="150" height="120" rx="14" />
        <rect x="196" y="70" width="120" height="96" rx="14" />
        <rect x="300" y="120" width="108" height="130" rx="14" />
        <rect x="40" y="250" width="120" height="150" rx="14" />
        <rect x="250" y="300" width="150" height="120" rx="14" />
        <rect x="30" y="470" width="160" height="150" rx="14" />
        <rect x="220" y="500" width="180" height="120" rx="14" />
        <rect x="60" y="650" width="130" height="110" rx="14" />
        <rect x="250" y="660" width="150" height="100" rx="14" />
      </g>

      {/* 主干道与支路（细、暗，纯结构） */}
      <g stroke="var(--map-road)" strokeLinecap="round" fill="none">
        <path d="M0,220 H430" strokeWidth="10" />
        <path d="M0,440 H430" strokeWidth="8" />
        <path d="M0,635 H430" strokeWidth="8" />
        <path d="M188,0 V780" strokeWidth="10" />
        <path d="M345,0 V300" strokeWidth="6" />
        <path d="M90,300 V470" strokeWidth="6" />
      </g>

      {/* 盘龙河水系（克制蓝绿，宽弱描边，非发光线） */}
      <path
        d="M-10,400 C90,395 150,430 240,415 C320,402 380,440 440,432"
        stroke="var(--map-water)"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />

      {/* 喀斯特山脊剪影（顶部一线，低对比，地方意象） */}
      <path
        d="M0,40 Q40,18 80,36 T160,30 T240,42 T320,24 T400,38 T430,30"
        stroke="var(--map-ridge)"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}
