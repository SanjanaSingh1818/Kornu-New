"use client";

import React, { useState, useEffect, useRef } from "react";
import { Car, Palette, Sparkles, Volume2, ShieldCheck, Zap } from "lucide-react";

interface Package {
  id: string;
  name: string;
  swedishName: string;
  price: number;
  lessons: number;
  perks: string[];
  popular?: boolean;
}

const PACKAGES: Package[] = [
  {
    id: "bronze",
    name: "Bronze Package",
    swedishName: "Grundpaketet Brons",
    price: 4900,
    lessons: 5,
    perks: ["5 Körlektioner (à 40 min)", "Digitalt Teori-paket", "Körkortsboken App", "Personlig studieplan"],
  },
  {
    id: "silver",
    name: "Silver Package",
    swedishName: "Mellanpaketet Silver",
    price: 9800,
    lessons: 10,
    perks: ["10 Körlektioner", "Riskettan (Teori)", "Digitalt Teori-paket", "Obegränsade teoriprov", "Låna bil till prov (rabatt)"],
    popular: true,
  },
  {
    id: "gold",
    name: "Gold Intensive",
    swedishName: "Intensivpaket Guld",
    price: 15200,
    lessons: 15,
    perks: ["15 Körlektioner", "Riskettan & Risktvåan (Halkbana)", "Komplett teoripaket", "Låna bil till uppkörning", "Garanterat provbokning"],
  },
  {
    id: "platinum",
    name: "Platinum Complete",
    swedishName: "Komplettpaket Platina",
    price: 24500,
    lessons: 25,
    perks: ["25 Körlektioner", "Riskettan", "Risktvåan (Halkbana)", "Handledarutbildning ingår", "Teorigaranti (vi betalar omprov)", "Prioriterad körlektionstid"],
  },
];

interface Interactive3DShowcaseProps {
  onSelectPackage: (pkg: Package) => void;
}

export default function Interactive3DShowcase({ onSelectPackage }: Interactive3DShowcaseProps) {
  const [selectedPkgIndex, setSelectedPkgIndex] = useState<number>(1); // default Silver
  const [carColor, setCarColor] = useState<string>("#004d3d"); // default signature forest green
  const [lightsOn, setLightsOn] = useState<boolean>(true);
  const [rotationAngle, setRotationAngle] = useState<number>(0.4); // Initial rotation
  const [hornActive, setHornActive] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const currentOffsetRef = useRef<number>(1); // For smooth transition animation of car horizontal movement
  const targetOffsetRef = useRef<number>(1);

  // Sound horn using Web Audio API
  const playHorn = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(440, ctx.currentTime);
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(445, ctx.currentTime);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      osc1.stop(ctx.currentTime + 0.4);
      osc2.stop(ctx.currentTime + 0.4);

      setHornActive(true);
      setTimeout(() => setHornActive(false), 400);
    } catch (e) {
      console.log("Audio not allowed yet or unsupported:", e);
    }
  };

  const playEngineRev = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(100, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(260, ctx.currentTime + 0.15);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.5);

      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
      // ignore
    }
  };

  useEffect(() => {
    targetOffsetRef.current = selectedPkgIndex;
    playEngineRev();
  }, [selectedPkgIndex]);

  // Canvas Vector Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let localRotation = rotationAngle;
    let wheelRotation = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Smooth horizontal animation of the car (Trafiko.se interactive feel)
      currentOffsetRef.current += (targetOffsetRef.current - currentOffsetRef.current) * 0.12;

      // Draw background sky (light-cyan to clean cream gradient)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, "#f0fdfa"); // light mint
      skyGrad.addColorStop(0.55, "#f8fafc"); // slate-50
      skyGrad.addColorStop(1, "#f1f5f9"); // slate-100
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw background perspective road
      ctx.strokeStyle = "rgba(16, 185, 129, 0.15)";
      ctx.lineWidth = 1.5;
      const horizonY = height * 0.45;

      for (let i = -10; i <= 20; i++) {
        ctx.beginPath();
        const startX = width / 2 + (i - 5) * 60;
        ctx.moveTo(startX, height);
        const endX = width / 2 + (i - 5) * 8 - (currentOffsetRef.current - 1.5) * 35;
        ctx.lineTo(endX, horizonY);
        ctx.stroke();
      }

      // Draw road markings (Sweden's white border lines)
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(width / 2 - 140 - (currentOffsetRef.current - 1.5) * 80, height);
      ctx.lineTo(width / 2 - 35 - (currentOffsetRef.current - 1.5) * 15, horizonY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(width / 2 + 140 - (currentOffsetRef.current - 1.5) * 80, height);
      ctx.lineTo(width / 2 + 35 - (currentOffsetRef.current - 1.5) * 15, horizonY);
      ctx.stroke();

      localRotation += 0.003;
      wheelRotation += 0.07;

      // Draw Car Shadow
      ctx.fillStyle = "rgba(0, 77, 61, 0.12)";
      ctx.beginPath();
      ctx.ellipse(width / 2, height * 0.72, 115, 42, 0, 0, Math.PI * 2);
      ctx.fill();

      // Car Projection
      ctx.save();
      ctx.translate(width / 2, height * 0.65);

      const angle = localRotation;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const project = (x: number, y: number, z: number) => {
        const rx = x * cosA - z * sinA;
        const rz = x * sinA + z * cosA;
        const ry = y - rz * 0.28;
        return { x: rx, y: ry, depth: rz };
      };

      const length = 135;
      const width3D = 70;
      const baseHeight = 0;
      const cabinHeight = -33;
      const roofHeight = -52;

      const vertices = {
        bFL: project(-width3D / 2, baseHeight, length / 2),
        bFR: project(width3D / 2, baseHeight, length / 2),
        bBL: project(-width3D / 2, baseHeight, -length / 2),
        bBR: project(width3D / 2, baseHeight, -length / 2),

        mFL: project(-width3D / 2, cabinHeight + 10, length / 2),
        mFR: project(width3D / 2, cabinHeight + 10, length / 2),
        mWindshieldBottom: project(-width3D / 2 + 4, cabinHeight, length / 5),
        mWindshieldBottomR: project(width3D / 2 - 4, cabinHeight, length / 5),
        mRearWindowBottom: project(-width3D / 2 + 4, cabinHeight, -length / 3),
        mRearWindowBottomR: project(width3D / 2 - 4, cabinHeight, -length / 3),
        mBL: project(-width3D / 2, cabinHeight + 8, -length / 2),
        mBR: project(width3D / 2, cabinHeight + 8, -length / 2),

        rFL: project(-width3D / 2.3, roofHeight, length / 8),
        rFR: project(width3D / 2.3, roofHeight, length / 8),
        rBL: project(-width3D / 2.3, roofHeight, -length / 4),
        rBR: project(width3D / 2.3, roofHeight, -length / 4),
      };

      // Wheels
      const wheels = [
        { cx: -width3D / 1.8, cy: 10, cz: length / 3.2 },
        { cx: width3D / 1.8, cy: 10, cz: length / 3.2 },
        { cx: -width3D / 1.8, cy: 10, cz: -length / 3.2 },
        { cx: width3D / 1.8, cy: 10, cz: -length / 3.2 },
      ];

      wheels.forEach((w) => {
        const wp = project(w.cx, w.cy, w.cz);
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(wp.x, wp.y, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.arc(wp.x, wp.y, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      // Main body panels
      ctx.fillStyle = carColor;
      ctx.strokeStyle = "rgba(0, 77, 61, 0.4)";
      ctx.lineWidth = 1.8;

      // Left Panel
      ctx.beginPath();
      ctx.moveTo(vertices.bBL.x, vertices.bBL.y);
      ctx.lineTo(vertices.bFL.x, vertices.bFL.y);
      ctx.lineTo(vertices.mFL.x, vertices.mFL.y);
      ctx.lineTo(vertices.mWindshieldBottom.x, vertices.mWindshieldBottom.y);
      ctx.lineTo(vertices.mRearWindowBottom.x, vertices.mRearWindowBottom.y);
      ctx.lineTo(vertices.mBL.x, vertices.mBL.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Right Panel
      ctx.beginPath();
      ctx.moveTo(vertices.bBR.x, vertices.bBR.y);
      ctx.lineTo(vertices.bFR.x, vertices.bFR.y);
      ctx.lineTo(vertices.mFR.x, vertices.mFR.y);
      ctx.lineTo(vertices.mWindshieldBottomR.x, vertices.mWindshieldBottomR.y);
      ctx.lineTo(vertices.mRearWindowBottomR.x, vertices.mRearWindowBottomR.y);
      ctx.lineTo(vertices.mBR.x, vertices.mBR.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Hood
      ctx.beginPath();
      ctx.moveTo(vertices.mFL.x, vertices.mFL.y);
      ctx.lineTo(vertices.mFR.x, vertices.mFR.y);
      ctx.lineTo(vertices.mWindshieldBottomR.x, vertices.mWindshieldBottomR.y);
      ctx.lineTo(vertices.mWindshieldBottom.x, vertices.mWindshieldBottom.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rear Deck
      ctx.beginPath();
      ctx.moveTo(vertices.mRearWindowBottom.x, vertices.mRearWindowBottom.y);
      ctx.lineTo(vertices.mRearWindowBottomR.x, vertices.mRearWindowBottomR.y);
      ctx.lineTo(vertices.mBR.x, vertices.mBR.y);
      ctx.lineTo(vertices.mBL.x, vertices.mBL.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Roof
      ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
      ctx.beginPath();
      ctx.moveTo(vertices.rFL.x, vertices.rFL.y);
      ctx.lineTo(vertices.rFR.x, vertices.rFR.y);
      ctx.lineTo(vertices.rBR.x, vertices.rBR.y);
      ctx.lineTo(vertices.rBL.x, vertices.rBL.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glass (Light Blue)
      ctx.fillStyle = "rgba(186, 230, 253, 0.55)";
      ctx.beginPath();
      ctx.moveTo(vertices.mWindshieldBottom.x, vertices.mWindshieldBottom.y);
      ctx.lineTo(vertices.mWindshieldBottomR.x, vertices.mWindshieldBottomR.y);
      ctx.lineTo(vertices.rFR.x, vertices.rFR.y);
      ctx.lineTo(vertices.rFL.x, vertices.rFL.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rear glass
      ctx.beginPath();
      ctx.moveTo(vertices.mRearWindowBottom.x, vertices.mRearWindowBottom.y);
      ctx.lineTo(vertices.mRearWindowBottomR.x, vertices.mRearWindowBottomR.y);
      ctx.lineTo(vertices.rBR.x, vertices.rBR.y);
      ctx.lineTo(vertices.rBL.x, vertices.rBL.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Front headlights glow
      const leftHeadlight = project(-width3D / 3.2, cabinHeight + 14, length / 2 + 1);
      const rightHeadlight = project(width3D / 3.2, cabinHeight + 14, length / 2 + 1);

      ctx.fillStyle = lightsOn ? "#fef08a" : "#cbd5e1";
      ctx.beginPath();
      ctx.arc(leftHeadlight.x, leftHeadlight.y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(rightHeadlight.x, rightHeadlight.y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (lightsOn && sinA > -0.2) {
        ctx.fillStyle = "rgba(253, 224, 71, 0.18)";
        const leftBeam1 = project(-width3D / 2 - 30, baseHeight + 15, length + 150);
        const leftBeam2 = project(-width3D / 4 + 10, baseHeight + 15, length + 150);

        ctx.beginPath();
        ctx.moveTo(leftHeadlight.x, leftHeadlight.y);
        ctx.lineTo(leftBeam1.x, leftBeam1.y);
        ctx.lineTo(leftBeam2.x, leftBeam2.y);
        ctx.closePath();
        ctx.fill();
      }

      // Horn waves
      if (hornActive) {
        ctx.strokeStyle = "rgba(16, 185, 129, 0.8)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, cabinHeight + 10, 45, -Math.PI / 3, Math.PI / 3);
        ctx.stroke();
      }

      // "ÖVNINGSKÖR" roof sign
      const signL = project(-20, roofHeight - 12, -length / 12);
      const signR = project(20, roofHeight - 12, -length / 12);
      const signLBottom = project(-20, roofHeight, -length / 12);
      const signRBottom = project(20, roofHeight, -length / 12);

      ctx.fillStyle = "#004d3d"; // Deep forest green
      ctx.beginPath();
      ctx.moveTo(signL.x, signL.y);
      ctx.lineTo(signR.x, signR.y);
      ctx.lineTo(signRBottom.x, signRBottom.y);
      ctx.lineTo(signLBottom.x, signLBottom.y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const textX = (signL.x + signR.x) / 2;
      const textY = (signL.y + signLBottom.y) / 2 + 3;
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 8px system-ui";
      ctx.textAlign = "center";
      ctx.fillText("ÖVNINGSKÖR", textX, textY);

      ctx.restore();

      ctx.fillStyle = "rgba(30, 41, 59, 0.6)";
      ctx.font = "600 11px system-ui";
      ctx.fillText("🇸🇪 Kornu Trafiko-Twin v2.5", 15, height - 15);

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [carColor, lightsOn, rotationAngle, hornActive]);

  const handleManualRotate = (dir: "left" | "right") => {
    setRotationAngle((prev) => prev + (dir === "left" ? -0.4 : 0.4));
  };

  const handleSelectPackageIndex = (index: number) => {
    setSelectedPkgIndex(index);
    onSelectPackage(PACKAGES[index]);
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-emerald-100 text-slate-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 bg-emerald-600 text-white font-extrabold px-3 py-1 text-[10px] rounded-bl-xl uppercase tracking-wider flex items-center gap-1">
        <Sparkles className="w-3 h-3 animate-pulse" />
        3D KÖRNINGSINTERAKTIVITET
      </div>

      <div className="text-center mb-6">
        <span className="text-xs font-black bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 uppercase tracking-wider">
          Anpassade Paketlösningar
        </span>
        <h2 className="text-3xl font-black mt-2 text-[#004d3d] tracking-tight">
          Hitta ditt Perfekta Körkortspaket
        </h2>
        <p className="text-xs text-slate-500 max-w-lg mx-auto mt-2">
          Klicka på paketen nedan för att se dem i 3D. Skolbilen flyttas omedelbart i realtid och anpassar sig efter ditt utbildningsval.
        </p>
      </div>

      {/* 3D Canvas Viewport */}
      <div className="relative rounded-2xl border border-emerald-100 aspect-[16/8] md:aspect-[21/9] w-full max-w-4xl mx-auto overflow-hidden shadow-sm">
        
        <div className="absolute top-3 left-4 flex gap-2 items-center z-10">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-[10px] uppercase font-bold text-[#004d3d] tracking-wider">
            Realtids-Rendering (Kornu 3D Model)
          </span>
        </div>

        <canvas
          ref={canvasRef}
          width={800}
          height={320}
          className="w-full h-full cursor-grab active:cursor-grabbing block"
        />

        {/* Dashboard Tools */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2 justify-between items-center bg-white/90 backdrop-blur-md p-2.5 rounded-xl border border-emerald-100/60 shadow-sm z-10">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
              <Palette className="w-3.5 h-3.5" /> Fordonsfärg:
            </span>
            <div className="flex gap-1.5">
              <button
                onClick={() => setCarColor("#004d3d")}
                className={`w-5 h-5 rounded-full bg-[#004d3d] border-2 transition-transform hover:scale-110 ${carColor === "#004d3d" ? "border-slate-800 scale-110" : "border-transparent"}`}
                title="Trafiko Green"
              />
              <button
                onClick={() => setCarColor("#059669")}
                className={`w-5 h-5 rounded-full bg-emerald-600 border-2 transition-transform hover:scale-110 ${carColor === "#059669" ? "border-slate-800 scale-110" : "border-transparent"}`}
                title="Mint Green"
              />
              <button
                onClick={() => setCarColor("#3b82f6")}
                className={`w-5 h-5 rounded-full bg-blue-500 border-2 transition-transform hover:scale-110 ${carColor === "#3b82f6" ? "border-slate-800 scale-110" : "border-transparent"}`}
                title="Classic Blue"
              />
              <button
                onClick={() => setCarColor("#ef4444")}
                className={`w-5 h-5 rounded-full bg-red-500 border-2 transition-transform hover:scale-110 ${carColor === "#ef4444" ? "border-slate-800 scale-110" : "border-transparent"}`}
                title="Sport Red"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleManualRotate("left")}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-2 py-1 text-[10px] rounded transition-colors"
            >
              Rotera ↺
            </button>
            <button
              onClick={() => handleManualRotate("right")}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-2 py-1 text-[10px] rounded transition-colors"
            >
              Rotera ↻
            </button>
            <button
              onClick={() => setLightsOn((prev) => !prev)}
              className={`px-2.5 py-1 text-[10px] font-bold rounded transition-colors ${lightsOn ? "bg-emerald-100 text-[#004d3d] border border-emerald-200" : "bg-slate-100 text-slate-500"}`}
            >
              💡 {lightsOn ? "Ljus På" : "Ljus Av"}
            </button>
            <button
              onClick={playHorn}
              className={`px-2.5 py-1 text-[10px] font-bold rounded bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1 ${hornActive ? "text-emerald-600 bg-emerald-50 border border-emerald-200" : "text-slate-700"}`}
            >
              <Volume2 className="w-3.5 h-3.5" /> Signalhorn!
            </button>
          </div>
        </div>
      </div>

      {/* Package Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
        {PACKAGES.map((pkg, idx) => {
          const isSelected = selectedPkgIndex === idx;
          return (
            <div
              key={pkg.id}
              onClick={() => handleSelectPackageIndex(idx)}
              className={`relative cursor-pointer transition-all duration-300 rounded-2xl p-5 border flex flex-col justify-between ${
                isSelected
                  ? "bg-slate-50 border-[#004d3d] ring-2 ring-emerald-600/10 translate-y-[-4px] shadow-lg"
                  : "bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50/50"
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 bg-emerald-600 text-white font-bold px-3 py-0.5 rounded-full text-[9px] tracking-wide uppercase">
                  Populärast
                </div>
              )}

              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold uppercase text-emerald-600 flex items-center gap-1">
                    <Zap className="w-3 h-3" /> Paket {idx + 1}
                  </span>
                  {isSelected && (
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  )}
                </div>

                <h3 className="text-base font-extrabold text-[#004d3d]">{pkg.swedishName}</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">{pkg.name}</p>

                {/* Benefits */}
                <ul className="mt-4 space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                  {pkg.perks.map((perk, pidx) => (
                    <li key={pidx} className="flex items-start gap-1.5">
                      <span className="text-emerald-500 font-extrabold mt-0.5">✓</span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & Book CTA */}
              <div className="mt-6 pt-3 border-t border-slate-100">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-slate-500">Pris (inkl. moms)</span>
                  <span className="text-xl font-black text-[#004d3d]">
                    {pkg.price.toLocaleString("sv-SE")} kr
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectPackageIndex(idx);
                    onSelectPackage(pkg);
                  }}
                  className={`w-full mt-3 py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
                    isSelected
                      ? "bg-[#004d3d] text-white hover:bg-[#003d31] shadow-md shadow-emerald-900/10"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <Car className="w-4 h-4 text-emerald-400" /> Boka Detta Paket
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Swedish Security Guarantees */}
      <div className="mt-6 flex flex-wrap items-center justify-around gap-4 bg-[#e6f4f1]/50 p-4 rounded-2xl border border-emerald-100 text-xs text-[#004d3d] font-bold">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <span>Sveriges Trafikskolors Riksförbund (STR) ansluten</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">🇸🇪</span>
          <span>Högsta godkännandegrad på provet (89% godkända)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-600">🛡️</span>
          <span>Säkra betalningar via Swish, BankID & Klarna</span>
        </div>
      </div>
    </div>
  );
}
