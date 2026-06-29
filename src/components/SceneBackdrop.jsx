import React from "react";

export default function SceneBackdrop() {
  return (
    <div className="scene-backdrop" aria-hidden="true">
      <div className="scene-backdrop__glow" />
      <div className="scene-backdrop__orb" />
      <svg className="scene-backdrop__mountains" viewBox="0 0 430 260" preserveAspectRatio="none">
        <path className="scene-backdrop__ridge scene-backdrop__ridge--far" d="M0 164 C42 124 78 150 118 108 C162 62 206 132 242 94 C294 39 330 118 370 82 C396 58 414 72 430 60 L430 260 L0 260 Z" />
        <path className="scene-backdrop__ridge scene-backdrop__ridge--near" d="M0 204 C44 170 84 190 126 154 C176 111 210 172 256 132 C300 94 340 150 382 118 C402 103 418 110 430 98 L430 260 L0 260 Z" />
        <path className="scene-backdrop__river" d="M-12 230 C72 210 112 244 188 222 C266 199 318 234 444 204" />
      </svg>
      <div className="scene-backdrop__lights" />
    </div>
  );
}
