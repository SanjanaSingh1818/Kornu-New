"use client";
import React from "react";

/**
 * A subtle curving road that runs vertically down the left side of the page.
 * Uses a pastel green stroke outline with a dashed center divider.
 * Positioned as a fixed layer behind all content, visible all the time.
 */
export default function RoadBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
      style={{
        // fade out on small screens where it feels cluttered
        opacity: "1",
      }}
    >
      <svg
        className="w-full h-full hidden md:block"
        viewBox="0 0 1400 6000"
        preserveAspectRatio="xMinYMin slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── Outer road borders (deep forest green, soft opacity) ── */}
        <path
          d="M -30 0
             C 60 400, 40 900, 180 1200
             C 330 1500, 60 1800, 140 2200
             C 230 2550, 60 2800, 200 3200
             C 320 3550, 80 3800, 220 4200
             C 350 4550, 140 4900, 160 5400
             C 180 5800, 260 6000, 260 6000"
          stroke="#004d3d"
          strokeOpacity="0.16"
          strokeWidth="26"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 70 0
             C 150 400, 140 900, 260 1200
             C 400 1500, 150 1800, 240 2200
             C 330 2550, 170 2800, 300 3200
             C 420 3550, 180 3800, 310 4200
             C 430 4550, 240 4900, 290 5400
             C 330 5800, 390 6000, 390 6000"
          stroke="#004d3d"
          strokeOpacity="0.16"
          strokeWidth="26"
          strokeLinecap="round"
          fill="none"
        />

        {/* ── Inner road surface (very light mint, wider soft stroke) ── */}
        <path
          d="M 20 0
             C 100 400, 90 900, 220 1200
             C 360 1500, 100 1800, 190 2200
             C 280 2550, 110 2800, 250 3200
             C 370 3550, 130 3800, 265 4200
             C 390 4550, 190 4900, 225 5400
             C 250 5800, 325 6000, 325 6000"
          stroke="#059669"
          strokeOpacity="0.07"
          strokeWidth="54"
          strokeLinecap="round"
          fill="none"
        />

        {/* ── Emerald dashed center line ── */}
        <path
          d="M 20 0
             C 100 400, 90 900, 220 1200
             C 360 1500, 100 1800, 190 2200
             C 280 2550, 110 2800, 250 3200
             C 370 3550, 130 3800, 265 4200
             C 390 4550, 190 4900, 225 5400
             C 250 5800, 325 6000, 325 6000"
          stroke="#10b981"
          strokeOpacity="0.32"
          strokeWidth="3"
          strokeDasharray="22 30"
          strokeLinecap="round"
          fill="none"
        />

        {/* ── Small decorative dots along the route ── */}
        {Array.from({ length: 40 }).map((_, i) => {
          const t = i / 39;
          // approximate Y positions along the path
          const y = t * 5800;
          // gentle sine wave offset matching the road's general x position
          const x = 160 + Math.sin(y / 400) * 80;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={2}
              fill="#10b981"
              fillOpacity="0.22"
            />
          );
        })}
      </svg>

      {/* Small hint dot at the very top on mobile to show there's a road */}
      <div className="block md:hidden absolute top-20 left-6 w-10 h-10 rounded-full bg-[#004d3d]/10 blur-xl" />
    </div>
  );
}
