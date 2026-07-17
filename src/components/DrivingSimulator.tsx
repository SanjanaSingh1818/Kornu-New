"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Play, RotateCcw, AlertTriangle, HelpCircle, Trophy } from "lucide-react";

interface LeaderboardEntry {
  id: number;
  driverName: string;
  score: number;
  timeSpent: number;
  mistakes: string;
  completedAt: string;
}

export default function DrivingSimulator() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [gameWon, setGameWon] = useState<boolean>(false);
  const [driverName, setDriverName] = useState<string>("");
  const [scoreSubmitted, setScoreSubmitted] = useState<boolean>(false);
  
  // Game telemetry states
  const [speed, setSpeed] = useState<number>(0); // km/h
  const [distance, setDistance] = useState<number>(0); // meters driven (goal: 1200)
  const [safetyScore, setSafetyScore] = useState<number>(100); // 0-100%
  const [activeLimit, setActiveLimit] = useState<number>(50); // 30, 50, 80 km/h
  const [mistakesList, setMistakesList] = useState<string[]>([]);
  const [activeAlert, setActiveAlert] = useState<string>("");

  // Leaderboard data
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loadingLeaderboard, setLoadingLeaderboard] = useState<boolean>(true);

  // References
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gameLoopRef = useRef<number | null>(null);
  
  // Game physical parameters
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const carX = useRef<number>(0); // -1.0 to 1.0 (road coordinates)
  const playerSpeed = useRef<number>(0); // internal velocity
  const roadOffset = useRef<number>(0);
  const distanceDriven = useRef<number>(0);
  const localSafetyScore = useRef<number>(100);
  const localMistakes = useRef<Set<string>>(new Set());
  const elapsedSeconds = useRef<number>(0);
  const startTimestamp = useRef<number>(0);

  // Hazard / Entity tracking
  const hazardType = useRef<"none" | "light" | "moose" | "speedSign">("none");
  const hazardZ = useRef<number>(0); // distance away, 100 to 0
  const hazardX = useRef<number>(0); // placement on/off road
  const hazardState = useRef<string>("green"); // For traffic lights: 'green', 'yellow', 'red'
  const hazardTimer = useRef<number>(0);
  const nextHazardDistance = useRef<number>(150); // next hazard triggers at this increment

  // Fetch leaderboard
  const fetchLeaderboard = useCallback(async () => {
    try {
      setLoadingLeaderboard(true);
      const res = await fetch("/api/scores");
      const json = await res.json();
      if (json.success) {
        setLeaderboard(json.data);
      }
    } catch (e) {
      console.error("Error fetching scores:", e);
    } finally {
      setLoadingLeaderboard(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchLeaderboard();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [fetchLeaderboard]);

  // Keyboard listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key] = true;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Beep sound effects
  const playSound = useCallback((type: "error" | "complete" | "blinker") => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (type === "error") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.setValueAtTime(100, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === "complete") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(330, ctx.currentTime);
        osc.frequency.setValueAtTime(440, ctx.currentTime + 0.15);
        osc.frequency.setValueAtTime(660, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
      } else if (type === "blinker") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      }
    } catch (e) {
      // safe ignore
    }
  }, []);

  // Safe deduction logging
  const deductSafetyPoints = useCallback((amount: number, reason: string) => {
    if (!localMistakes.current.has(reason)) {
      localMistakes.current.add(reason);
      playSound("error");
      localSafetyScore.current = Math.max(0, localSafetyScore.current - amount);
      setSafetyScore(localSafetyScore.current);
      setMistakesList(Array.from(localMistakes.current));
      setActiveAlert(`⚠️ -${amount}%: ${reason}`);
      setTimeout(() => setActiveAlert(""), 3000);
    }
  }, [playSound]);

  // Start the Simulator
  const startGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setGameWon(false);
    setScoreSubmitted(false);
    carX.current = 0;
    playerSpeed.current = 0;
    distanceDriven.current = 0;
    localSafetyScore.current = 100;
    localMistakes.current = new Set();
    setSafetyScore(100);
    setMistakesList([]);
    setSpeed(0);
    setDistance(0);
    setActiveLimit(50);
    setActiveAlert("Håll hastigheten och se upp för älgar och rödlysen!");
    setTimeout(() => setActiveAlert(""), 4000);
    
    elapsedSeconds.current = 0;
    startTimestamp.current = Date.now();

    hazardType.current = "none";
    hazardZ.current = 0;
    nextHazardDistance.current = 150;
  };

  // Game Loop
  useEffect(() => {
    if (!isPlaying || gameOver || gameWon) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const tick = () => {
      const keys = keysPressed.current;
      
      // Steering (Left / Right)
      let steeringInput = 0;
      if (keys["ArrowLeft"] || keys["a"] || keys["A"]) {
        steeringInput = -1;
        carX.current = Math.max(-1.4, carX.current - 0.04);
      }
      if (keys["ArrowRight"] || keys["d"] || keys["D"]) {
        steeringInput = 1;
        carX.current = Math.min(1.4, carX.current + 0.04);
      }

      // Acceleration / Braking
      if (keys["ArrowUp"] || keys["w"] || keys["W"]) {
        const limitSpeed = activeLimit === 30 ? 6 : activeLimit === 50 ? 10 : 16;
        playerSpeed.current += (limitSpeed - playerSpeed.current) * 0.04 + 0.1;
      } else if (keys["ArrowDown"] || keys["s"] || keys["S"] || keys[" "]) {
        playerSpeed.current = Math.max(0, playerSpeed.current - 0.8);
      } else {
        playerSpeed.current = Math.max(0, playerSpeed.current - 0.1);
      }

      const kmh = Math.round(playerSpeed.current * 7.5);
      setSpeed(kmh);

      if (kmh > 0) {
        distanceDriven.current += playerSpeed.current * 0.12;
        setDistance(Math.round(distanceDriven.current));
      }

      elapsedSeconds.current = (Date.now() - startTimestamp.current) / 1000;

      if (distanceDriven.current >= 1200) {
        setIsPlaying(false);
        setGameWon(true);
        playSound("complete");
        return;
      }

      if (localSafetyScore.current <= 15) {
        setIsPlaying(false);
        setGameOver(true);
        playSound("error");
        return;
      }

      // Hazards spawning
      if (distanceDriven.current > nextHazardDistance.current && hazardType.current === "none") {
        const roll = Math.random();
        if (roll < 0.3) {
          hazardType.current = "light";
          hazardZ.current = 100;
          hazardX.current = 0.5;
          hazardState.current = "green";
          hazardTimer.current = 0;
        } else if (roll < 0.65) {
          hazardType.current = "moose";
          hazardZ.current = 100;
          hazardX.current = -1.2;
        } else {
          hazardType.current = "speedSign";
          hazardZ.current = 100;
          hazardX.current = -0.7;
          const choices = [30, 80];
          hazardState.current = String(choices[Math.floor(Math.random() * choices.length)]);
        }
        nextHazardDistance.current += Math.random() * 200 + 220;
      }

      if (hazardType.current !== "none") {
        hazardZ.current -= playerSpeed.current * 0.35;

        if (hazardType.current === "light") {
          hazardTimer.current += 1;
          if (hazardTimer.current > 40 && hazardState.current === "green") {
            hazardState.current = "yellow";
            hazardTimer.current = 0;
          } else if (hazardTimer.current > 25 && hazardState.current === "yellow") {
            hazardState.current = "red";
            hazardTimer.current = 0;
          } else if (hazardTimer.current > 60 && hazardState.current === "red") {
            hazardState.current = "green";
            hazardTimer.current = 0;
          }

          if (hazardZ.current < 15 && hazardZ.current > 0) {
            if (hazardState.current === "red" && kmh > 5) {
              deductSafetyPoints(25, "Körde mot rött ljus (Ran Red Light)");
            }
          }
        }

        if (hazardType.current === "moose") {
          hazardX.current += 0.025;
          if (hazardZ.current < 18 && hazardZ.current > -5) {
            const carInLane = Math.abs(carX.current - hazardX.current) < 0.45;
            if (carInLane && kmh > 15) {
              deductSafetyPoints(40, "Kollision med Älg (Moose Collision!)");
            } else if (carInLane && kmh > 0) {
              deductSafetyPoints(15, "Gjorde ej nöd-stopp för älg");
            }
          }
        }

        if (hazardType.current === "speedSign") {
          if (hazardZ.current < 15 && hazardZ.current > 0) {
            const newLim = Number(hazardState.current);
            if (activeLimit !== newLim) {
              setActiveLimit(newLim);
              setActiveAlert(`Ny hastighet: ${newLim} km/h!`);
              setTimeout(() => setActiveAlert(""), 2000);
            }
          }
        }

        if (kmh > activeLimit + 5) {
          deductSafetyPoints(15, `Hastighetsöverträdelse (Drev över ${activeLimit} km/h!)`);
        }

        if (hazardZ.current <= -10) {
          hazardType.current = "none";
        }
      }

      if (Math.abs(carX.current) > 1.15 && kmh > 10) {
        deductSafetyPoints(5, "Körde i vägrenen (Drove off shoulder)");
      }

      // Drawing
      roadOffset.current += playerSpeed.current * 0.4;

      // Sky
      ctx.fillStyle = "#bae6fd";
      ctx.fillRect(0, 0, width, height * 0.45);

      // Swedish Sun
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(width - 80, 50, 22, 0, Math.PI * 2);
      ctx.fill();

      // Mountains
      ctx.fillStyle = "#004d3d";
      ctx.beginPath();
      ctx.moveTo(0, height * 0.45);
      ctx.lineTo(width * 0.25, height * 0.35);
      ctx.lineTo(width * 0.5, height * 0.45);
      ctx.lineTo(width * 0.75, height * 0.38);
      ctx.lineTo(width, height * 0.45);
      ctx.closePath();
      ctx.fill();

      // Countryside Ground
      ctx.fillStyle = "#065f46";
      ctx.fillRect(0, height * 0.45, width, height * 0.55);

      // Road perspective
      const horizonY = height * 0.45;
      const roadCenterHorizon = width / 2 + Math.sin(roadOffset.current * 0.005) * 50;

      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(width, height);
      ctx.lineTo(roadCenterHorizon + 18, horizonY);
      ctx.lineTo(roadCenterHorizon - 18, horizonY);
      ctx.closePath();
      ctx.fill();

      // Swedish road markers
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      
      ctx.beginPath();
      ctx.moveTo(10, height);
      ctx.lineTo(roadCenterHorizon - 16, horizonY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(width - 10, height);
      ctx.lineTo(roadCenterHorizon + 16, horizonY);
      ctx.stroke();

      // Dashed center line
      ctx.strokeStyle = "#eab308";
      ctx.lineWidth = 3;
      const dashesCount = 12;
      for (let i = 0; i < dashesCount; i++) {
        const depth = i / dashesCount;
        const animatedDepth = (depth + (roadOffset.current * 0.02) % 1) % 1;
        const animatedNextDepth = Math.min(0.99, animatedDepth + 0.05);

        const dY = height - (height - horizonY) * animatedDepth;
        const dNextY = height - (height - horizonY) * animatedNextDepth;

        const centerCurrentX = width / 2 + (roadCenterHorizon - width / 2) * animatedDepth;
        const centerNextX = width / 2 + (roadCenterHorizon - width / 2) * animatedNextDepth;

        ctx.beginPath();
        ctx.moveTo(centerCurrentX, dY);
        ctx.lineTo(centerNextX, dNextY);
        ctx.stroke();
      }

      // Draw active hazard
      if (hazardType.current !== "none") {
        const hz = hazardZ.current;
        const hDepth = (100 - hz) / 100;

        if (hDepth >= 0 && hDepth <= 1) {
          const hy = horizonY + (height - horizonY) * hDepth;
          const roadCX = width / 2 + (roadCenterHorizon - width / 2) * hDepth;
          const hScale = hDepth * 3.5;
          const hx = roadCX + (hazardX.current) * (width * 0.3 * hDepth);

          if (hazardType.current === "light") {
            ctx.fillStyle = "#0f172a";
            ctx.fillRect(hx - 2 * hScale, hy - 45 * hScale, 4 * hScale, 45 * hScale);
            ctx.fillRect(hx - 7 * hScale, hy - 58 * hScale, 14 * hScale, 20 * hScale);

            ctx.fillStyle = hazardState.current === "red" ? "#ef4444" : "#475569";
            ctx.beginPath();
            ctx.arc(hx, hy - 53 * hScale, 2.5 * hScale, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = hazardState.current === "yellow" ? "#eab308" : "#475569";
            ctx.beginPath();
            ctx.arc(hx, hy - 48 * hScale, 2.5 * hScale, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = hazardState.current === "green" ? "#22c55e" : "#475569";
            ctx.beginPath();
            ctx.arc(hx, hy - 43 * hScale, 2.5 * hScale, 0, Math.PI * 2);
            ctx.fill();
          }

          if (hazardType.current === "moose") {
            ctx.fillStyle = "#5c2d17";
            ctx.fillRect(hx - 12 * hScale, hy - 18 * hScale, 24 * hScale, 12 * hScale);
            ctx.fillRect(hx - 10 * hScale, hy - 8 * hScale, 2.5 * hScale, 8 * hScale);
            ctx.fillRect(hx + 7 * hScale, hy - 8 * hScale, 2.5 * hScale, 8 * hScale);
            ctx.fillRect(hx + 8 * hScale, hy - 25 * hScale, 5 * hScale, 10 * hScale);
            ctx.fillRect(hx + 10 * hScale, hy - 25 * hScale, 6 * hScale, 4 * hScale);
            ctx.fillStyle = "#f59e0b";
            ctx.fillRect(hx + 7 * hScale, hy - 29 * hScale, 4 * hScale, 5 * hScale);

            if (hz < 30) {
              ctx.strokeStyle = "#ef4444";
              ctx.lineWidth = 2;
              ctx.strokeRect(hx - 16 * hScale, hy - 32 * hScale, 32 * hScale, 34 * hScale);
            }
          }

          if (hazardType.current === "speedSign") {
            ctx.fillStyle = "#ef4444";
            ctx.beginPath();
            ctx.arc(hx, hy - 32 * hScale, 12 * hScale, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#fef08a";
            ctx.beginPath();
            ctx.arc(hx, hy - 32 * hScale, 9 * hScale, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#000000";
            ctx.font = `bold ${Math.max(6, Math.round(8 * hScale))}px Arial`;
            ctx.textAlign = "center";
            ctx.fillText(hazardState.current, hx, hy - 29 * hScale);

            ctx.fillStyle = "#cbd5e1";
            ctx.fillRect(hx - 1.5 * hScale, hy - 20 * hScale, 3 * hScale, 20 * hScale);
          }
        }
      }

      // Interior dashboard overlay
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, height * 0.78, width, height * 0.22);
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3;
      ctx.strokeRect(0, height * 0.78, width, 1);

      // Rotating Steering Wheel
      ctx.save();
      ctx.translate(width / 2, height * 0.94);
      const wheelRot = carX.current * 1.1 + (steeringInput * 0.2);
      ctx.rotate(wheelRot);

      ctx.strokeStyle = "#020617";
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(0, 0, 48, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#10b981"; // Beautiful emerald grip points
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(0, 0, 48, -Math.PI / 4, Math.PI / 4);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 48, Math.PI * 0.75, Math.PI * 1.25);
      ctx.stroke();

      ctx.fillStyle = "#1e293b";
      ctx.fillRect(-45, -4, 90, 8);
      ctx.fillRect(-4, -10, 8, 48);

      ctx.fillStyle = "#022c22";
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.restore();

      // Gauges Left
      ctx.fillStyle = "#022c22";
      ctx.beginPath();
      ctx.arc(width * 0.18, height * 0.89, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 11px system-ui";
      ctx.textAlign = "center";
      ctx.fillText(`${kmh}`, width * 0.18, height * 0.88);
      ctx.fillStyle = "#a7f3d0";
      ctx.font = "8px system-ui";
      ctx.fillText("km/h", width * 0.18, height * 0.94);

      // Gauges Right
      ctx.fillStyle = "#022c22";
      ctx.beginPath();
      ctx.arc(width * 0.82, height * 0.89, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = localSafetyScore.current > 50 ? "#10b981" : "#ef4444";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 11px system-ui";
      ctx.fillText(`${localSafetyScore.current}%`, width * 0.82, height * 0.88);
      ctx.fillStyle = "#a7f3d0";
      ctx.font = "8px system-ui";
      ctx.fillText("Säkerhet", width * 0.82, height * 0.94);

      const blinkerLeftOn = keysPressed.current["q"] || keysPressed.current["Q"];
      const blinkerRightOn = keysPressed.current["e"] || keysPressed.current["E"];
      if ((blinkerLeftOn || blinkerRightOn) && Math.round(roadOffset.current) % 15 === 0) {
        playSound("blinker");
      }

      gameLoopRef.current = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [isPlaying, gameOver, gameWon, activeLimit, deductSafetyPoints, playSound]);

  const handleSubmitScore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!driverName.trim()) return;

    try {
      const finalScore = Math.max(0, safetyScore + Math.round(Math.max(0, 180 - elapsedSeconds.current) * 0.2));
      const res = await fetch("/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          driverName,
          score: finalScore,
          timeSpent: parseFloat(elapsedSeconds.current.toFixed(1)),
          mistakes: mistakesList.join(", ") || "Inga fel",
        }),
      });
      const json = await res.json();
      if (json.success) {
        setScoreSubmitted(true);
        fetchLeaderboard();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full bg-white border border-emerald-100 rounded-3xl p-6 md:p-8 shadow-xl text-slate-800">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Driving screen */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs bg-[#e6f4f1] text-[#004d3d] px-3 py-1 rounded-full border border-emerald-100 uppercase tracking-widest font-black">
                KORNU VIRTUELLUTBILDNING
              </span>
              <h2 className="text-2xl font-black mt-1 text-[#004d3d]">Övningskörnings-Simulator</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-bold">Hastighetsgräns:</span>
              <span className="bg-red-500 text-white font-extrabold w-8 h-8 rounded-full flex items-center justify-center text-xs ring-2 ring-white shadow">
                {activeLimit}
              </span>
            </div>
          </div>

          <div className="relative bg-black rounded-2xl overflow-hidden border border-slate-900 aspect-[16/9] shadow-md">
            {!isPlaying && !gameOver && !gameWon && (
              <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-10 text-white">
                <div className="w-16 h-16 bg-[#004d3d] text-white rounded-full flex items-center justify-center shadow-lg mb-4 animate-bounce">
                  <Play className="w-8 h-8 fill-current translate-x-0.5" />
                </div>
                <h3 className="text-xl font-black">Testa dina reflexer gratis!</h3>
                <p className="text-xs text-slate-400 max-w-md mt-2">
                  Navigera på den svenska 3D-vägen. Undvik kollisioner med vilda djur och stanna för rödljus. Spara dina poäng i databasen!
                </p>

                <div className="grid grid-cols-2 gap-4 max-w-sm mt-6 text-left border-t border-slate-800 pt-4 w-full text-xs">
                  <div>
                    <span className="font-extrabold text-emerald-400">↑ / W:</span> Gasa
                  </div>
                  <div>
                    <span className="font-extrabold text-emerald-400">↓ / S / SPACE:</span> Bromsa
                  </div>
                  <div>
                    <span className="font-extrabold text-emerald-400">← / A:</span> Sväng Vänster
                  </div>
                  <div>
                    <span className="font-extrabold text-emerald-400">→ / D:</span> Sväng Höger
                  </div>
                </div>

                <button
                  onClick={startGame}
                  className="mt-6 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-2.5 rounded-xl text-xs shadow-md"
                >
                  Starta Testkörning (Start)
                </button>
              </div>
            )}

            {gameOver && (
              <div className="absolute inset-0 bg-red-950/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-10 text-white">
                <AlertTriangle className="w-16 h-16 text-red-500 mb-4 animate-pulse" />
                <h3 className="text-xl font-extrabold text-red-400">Ej godkänd simulatorkörning</h3>
                <p className="text-xs text-slate-300 max-w-md mt-2">
                  Din säkerhetsmätare sjönk under godkänd gräns. Vi hjälper dig att finslipa dina färdigheter!
                </p>

                <button
                  onClick={startGame}
                  className="mt-6 bg-white text-slate-950 font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 hover:bg-slate-100 text-xs transition-colors"
                >
                  <RotateCcw className="w-4 h-4" /> Försök Igen
                </button>
              </div>
            )}

            {gameWon && (
              <div className="absolute inset-0 bg-emerald-950/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-10 text-white">
                <span className="text-3xl mb-2">🇸🇪</span>
                <h3 className="text-xl font-extrabold text-emerald-400">Perfekt Genomfört Prov!</h3>
                <p className="text-xs text-slate-300 max-w-md mt-1">
                  Du nådde mållinjen med {safetyScore}% kvar i säkerhetsbetyg. Spara din poäng!
                </p>

                {!scoreSubmitted ? (
                  <form onSubmit={handleSubmitScore} className="mt-6 w-full max-w-xs bg-slate-900 p-4 rounded-xl border border-emerald-500/20">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={driverName}
                        onChange={(e) => setDriverName(e.target.value)}
                        placeholder="Ditt Namn"
                        className="flex-1 bg-black border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                        maxLength={25}
                        required
                      />
                      <button
                        type="submit"
                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-1.5 rounded-lg text-xs"
                      >
                        Spara
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="mt-6 bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-lg text-xs border border-emerald-500/30">
                    Sparad i databasen!
                  </div>
                )}

                <button
                  onClick={startGame}
                  className="mt-4 text-xs underline text-slate-400 hover:text-white"
                >
                  Kör igen ↺
                </button>
              </div>
            )}

            <canvas
              ref={canvasRef}
              width={640}
              height={360}
              className="w-full h-full block"
            />

            {isPlaying && activeAlert && (
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-slate-950/90 border border-emerald-500/40 text-emerald-400 px-4 py-1.5 rounded-full text-[10px] font-bold shadow-lg z-10">
                {activeAlert}
              </div>
            )}

            {isPlaying && (
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] bg-slate-950/85 backdrop-blur-sm px-3 py-2 rounded-lg border border-slate-800 z-10 text-white">
                <div>
                  <span className="text-slate-400">Sträcka:</span>{" "}
                  <span className="font-mono font-bold text-white">{distance}m / 1200m</span>
                </div>
                <div className="flex-1 mx-4 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full" style={{ width: `${(distance / 1200) * 100}%` }} />
                </div>
                <div>
                  <span className="text-slate-400">Säkerhet:</span>{" "}
                  <span className={`font-mono font-bold ${safetyScore > 75 ? "text-emerald-400" : "text-red-400"}`}>{safetyScore}%</span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-500 bg-slate-50 p-3 rounded-xl border border-emerald-50">
            <span className="font-bold text-[#004d3d] uppercase flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5" /> Tips:
            </span>
            <span>Håll hastigheten under gällande begränsning för att undvika poängavdrag!</span>
          </div>
        </div>

        {/* Database highscore list */}
        <div className="w-full lg:w-72 bg-slate-50 border border-emerald-100 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#004d3d]">
                Topplista (Sverige)
              </h3>
            </div>

            {loadingLeaderboard ? (
              <div className="space-y-2 py-4">
                <div className="h-6 bg-slate-200 rounded animate-pulse" />
                <div className="h-6 bg-slate-200 rounded animate-pulse" />
              </div>
            ) : (
              <div className="space-y-1.5 max-h-[290px] overflow-y-auto pr-1">
                {leaderboard.map((entry, index) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between text-xs bg-white p-2 rounded-lg border border-emerald-50/50"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-[10px] text-slate-400 font-bold">#{index + 1}</span>
                      <span className="font-semibold text-slate-700 truncate">{entry.driverName}</span>
                    </div>
                    <span className="text-emerald-600 font-mono font-black shrink-0">{entry.score}p</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] text-slate-400 text-center">
            Resultat sparas i vår Postgres-databas.
          </div>
        </div>

      </div>
    </div>
  );
}
