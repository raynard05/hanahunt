"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import GameTopBar from "@/components/topbar/Topbar";
import ExitConfirmModal from "@/components/exit/ExitConfirmModal";
import FullscreenPrompt from "@/components/fullscreen/FullscreenPrompt";
import { ULAR_ROUNDS_DATA, UlarAksaraItem } from "./ular-data";
import "./ular.css";

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

interface GridPoint {
  x: number;
  y: number;
}

interface PlacedAksara extends UlarAksaraItem {
  x: number;
  y: number;
}

const GRID_COLS = 20;
const GRID_ROWS = 12;
const INITIAL_SNAKE: GridPoint[] = [
  { x: 4, y: 6 },
  { x: 3, y: 6 },
  { x: 2, y: 6 },
];

const OPPOSITE_DIR: Record<Direction, Direction> = {
  UP: "DOWN",
  DOWN: "UP",
  LEFT: "RIGHT",
  RIGHT: "LEFT",
};

function generateRoundFoods(items: UlarAksaraItem[]): PlacedAksara[] {
  const occupied = new Set<string>();
  INITIAL_SNAKE.forEach((p) => occupied.add(`${p.x},${p.y}`));
  // Keep a small buffer in front of the snake head
  occupied.add("5,6");
  occupied.add("6,6");

  const placed: PlacedAksara[] = [];
  for (const item of items) {
    let x = 0;
    let y = 0;
    let tries = 0;
    do {
      x = Math.floor(Math.random() * GRID_COLS);
      y = Math.floor(Math.random() * GRID_ROWS);
      tries++;
    } while (occupied.has(`${x},${y}`) && tries < 200);
    occupied.add(`${x},${y}`);
    placed.push({ ...item, x, y });
  }
  return placed;
}

export default function UlarGamePage() {
  const router = useRouter();

  const [roundIndex, setRoundIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [snake, setSnake] = useState<GridPoint[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const directionRef = useRef<Direction>("RIGHT");

  const [foods, setFoods] = useState<PlacedAksara[]>([]);

  useEffect(() => {
    setFoods(generateRoundFoods(ULAR_ROUNDS_DATA[0].items));
  }, []);
  const [isPaused, setIsPaused] = useState(true);
  const [popupMode, setPopupMode] = useState<
    "intro" | "wrong" | "round_done" | "game_done" | null
  >("intro");
  const [wrongAksara, setWrongAksara] = useState<PlacedAksara | null>(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Analog joystick state
  const analogBaseRef = useRef<HTMLDivElement | null>(null);
  const [knobOffset, setKnobOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const isDraggingAnalog = useRef(false);

  const changeDirection = useCallback((nextDir: Direction) => {
    if (OPPOSITE_DIR[directionRef.current] === nextDir) return;
    directionRef.current = nextDir;
    setDirection(nextDir);
  }, []);

  const startRound = useCallback((idx: number) => {
    setRoundIndex(idx);
    setSnake(INITIAL_SNAKE);
    directionRef.current = "RIGHT";
    setDirection("RIGHT");
    setFoods(generateRoundFoods(ULAR_ROUNDS_DATA[idx].items));
    setPopupMode(null);
    setIsPaused(false);
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isPaused || popupMode !== null || showExitConfirm) return;
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          e.preventDefault();
          changeDirection("UP");
          break;
        case "ArrowDown":
        case "s":
        case "S":
          e.preventDefault();
          changeDirection("DOWN");
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          e.preventDefault();
          changeDirection("LEFT");
          break;
        case "ArrowRight":
        case "d":
        case "D":
          e.preventDefault();
          changeDirection("RIGHT");
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [changeDirection, isPaused, popupMode, showExitConfirm]);

  // Game loop
  useEffect(() => {
    if (isPaused || popupMode !== null || showExitConfirm) return;

    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const dir = directionRef.current;
        let nextX = head.x;
        let nextY = head.y;

        if (dir === "UP") nextY = (head.y - 1 + GRID_ROWS) % GRID_ROWS;
        if (dir === "DOWN") nextY = (head.y + 1) % GRID_ROWS;
        if (dir === "LEFT") nextX = (head.x - 1 + GRID_COLS) % GRID_COLS;
        if (dir === "RIGHT") nextX = (head.x + 1) % GRID_COLS;

        const nextHead = { x: nextX, y: nextY };
        const hitFood = foods.find((f) => f.x === nextX && f.y === nextY);

        if (hitFood) {
          if (!hitFood.isMurda) {
            // Ular menolak aksara Legena -> pop up salah & pindahkan aksara ke posisi acak lain
            setWrongAksara(hitFood);
            setPopupMode("wrong");
            setIsPaused(true);
            setFoods((prevFoods) => {
              const occupied = new Set<string>();
              prevSnake.forEach((p) => occupied.add(`${p.x},${p.y}`));
              prevFoods.forEach((f) => occupied.add(`${f.x},${f.y}`));
              let rx = 0;
              let ry = 0;
              let tries = 0;
              do {
                rx = Math.floor(Math.random() * GRID_COLS);
                ry = Math.floor(Math.random() * GRID_ROWS);
                tries++;
              } while (occupied.has(`${rx},${ry}`) && tries < 200);
              return prevFoods.map((f) =>
                f.id === hitFood.id ? { ...f, x: rx, y: ry } : f
              );
            });
            return prevSnake;
          }

          // Aksara Murda benar -> skor bertambah, ular memanjang
          setScore((s) => s + 10);
          const remainingFoods = foods.filter((f) => f.id !== hitFood.id);
          setFoods(remainingFoods);

          const remainingMurda = remainingFoods.filter((f) => f.isMurda).length;
          if (remainingMurda === 0) {
            setIsPaused(true);
            if (roundIndex >= ULAR_ROUNDS_DATA.length - 1) {
              setPopupMode("game_done");
            } else {
              setPopupMode("round_done");
            }
          }

          return [nextHead, ...prevSnake];
        }

        return [nextHead, ...prevSnake.slice(0, -1)];
      });
    }, 200);

    return () => clearInterval(interval);
  }, [foods, isPaused, popupMode, roundIndex, showExitConfirm]);

  // Analog pointer handlers
  const handleAnalogPointer = useCallback(
    (clientX: number, clientY: number) => {
      const base = analogBaseRef.current;
      if (!base) return;
      const rect = base.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const maxRadius = rect.width * 0.32;
      const dist = Math.hypot(dx, dy);

      const clampedDist = Math.min(dist, maxRadius);
      const angle = Math.atan2(dy, dx);
      setKnobOffset({
        x: Math.cos(angle) * clampedDist,
        y: Math.sin(angle) * clampedDist,
      });

      if (dist > rect.width * 0.12) {
        if (Math.abs(dx) > Math.abs(dy)) {
          changeDirection(dx > 0 ? "RIGHT" : "LEFT");
        } else {
          changeDirection(dy > 0 ? "DOWN" : "UP");
        }
      }
    },
    [changeDirection]
  );

  const resetAnalog = useCallback(() => {
    isDraggingAnalog.current = false;
    setKnobOffset({ x: 0, y: 0 });
  }, []);

  const currentRound = ULAR_ROUNDS_DATA[roundIndex];
  const remainingMurdaCount = foods.filter((f) => f.isMurda).length;

  return (
    <main className="hh-ular-viewport">
      <div className="hh-ular-bg" />
      <div className="hh-ular-overlay" />

      {/* Top Bar */}
      <div className="hh-ular-topbar-wrap">
        <GameTopBar
          score={score}
          onHomeClick={() => {
            setIsPaused(true);
            setShowExitConfirm(true);
          }}
        />
      </div>

      {/* Instruksi & Info Ronde */}
      <div className="hh-ular-hud">
        <p className="hh-ular-instruction">
          Golekana lan panganen aksara sing kalebu Aksara Murda wae! Aja nganti
          mangan Aksara Legena!
        </p>
        <div className="hh-ular-round-pill">
          Ronde {currentRound.round} / {ULAR_ROUNDS_DATA.length} &bull; Sisa
          Murda: {remainingMurdaCount}
        </div>
      </div>

      {/* Arena Permainan Ular */}
      <div className="hh-ular-arena-wrap">
        <div className="hh-ular-arena">
          <div className="hh-ular-grid-bg" />

          {/* Makanan Aksara */}
          {foods.map((food) => (
            <div
              key={food.id}
              className="hh-ular-food is-murda"
              style={{
                gridColumnStart: food.x + 1,
                gridRowStart: food.y + 1,
              }}
              title={food.latin}
            >
              <span className="hh-ular-food-java">{food.javanese}</span>
              <span className="hh-ular-food-latin">{food.latin}</span>
            </div>
          ))}

          {/* Ular Custom */}
          {snake.map((seg, idx) => {
            const isHead = idx === 0;
            return (
              <div
                key={`seg-${idx}-${seg.x}-${seg.y}`}
                className="hh-ular-segment"
                style={{
                  gridColumnStart: seg.x + 1,
                  gridRowStart: seg.y + 1,
                }}
              >
                {isHead ? (
                  <div className={`hh-ular-head dir-${direction}`}>
                    <div className="hh-ular-eyes">
                      <div className="hh-ular-eye">
                        <div className="hh-ular-pupil" />
                      </div>
                      <div className="hh-ular-eye">
                        <div className="hh-ular-pupil" />
                      </div>
                    </div>
                    <div className="hh-ular-tongue" />
                  </div>
                ) : (
                  <div className="hh-ular-body" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Analog di Pojok Kanan Bawah */}
      <div className="hh-ular-analog-wrap">
        <div
          ref={analogBaseRef}
          className="hh-ular-analog-base"
          onPointerDown={(e) => {
            isDraggingAnalog.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            handleAnalogPointer(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDraggingAnalog.current) return;
            handleAnalogPointer(e.clientX, e.clientY);
          }}
          onPointerUp={resetAnalog}
          onPointerCancel={resetAnalog}
        >
          <button
            type="button"
            className="hh-ular-analog-dir up"
            aria-label="Munggah"
            onClick={() => changeDirection("UP")}
          >
            <ArrowUp size={16} />
          </button>
          <button
            type="button"
            className="hh-ular-analog-dir down"
            aria-label="Mudhun"
            onClick={() => changeDirection("DOWN")}
          >
            <ArrowDown size={16} />
          </button>
          <button
            type="button"
            className="hh-ular-analog-dir left"
            aria-label="Ngiwa"
            onClick={() => changeDirection("LEFT")}
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            className="hh-ular-analog-dir right"
            aria-label="Nengen"
            onClick={() => changeDirection("RIGHT")}
          >
            <ArrowRight size={16} />
          </button>

          <div
            className="hh-ular-analog-knob"
            style={{
              transform: `translate(${knobOffset.x}px, ${knobOffset.y}px)`,
            }}
          />
        </div>
      </div>

      {/* Pop-up Pembuka */}
      {popupMode === "intro" && (
        <div className="hh-ular-modal-overlay">
          <div className="hh-ular-modal-card">
            <h2 className="hh-ular-modal-title">Mini Game Ula Aksara</h2>
            <p className="hh-ular-modal-body">
              Golekana lan panganen aksara sing kalebu{" "}
              <strong>Aksara Murda</strong> wae!
              <br />
              Aja nganti mangan <strong>Aksara Legena</strong>. Gunakake analog
              ing pojok kanan ngisor utawa tombol arah keyboard.
            </p>
            <button
              type="button"
              className="hh-ular-modal-btn"
              onClick={() => startRound(0)}
            >
              Miwiti Dolanan
            </button>
          </div>
        </div>
      )}

      {/* Pop-up Salah (Makan Aksara Merah) */}
      {popupMode === "wrong" && wrongAksara && (
        <div className="hh-ular-modal-overlay">
          <div className="hh-ular-modal-card">
            <h2 className="hh-ular-modal-title is-wrong">Salah!</h2>
            <p className="hh-ular-modal-body">
              Ula nolak mangan aksara{" "}
              <strong>
                {wrongAksara.javanese} ({wrongAksara.latin})
              </strong>{" "}
              amarga kuwi kalebu <strong>Aksara Legena</strong>, dudu Aksara
              Murda!
            </p>
            <button
              type="button"
              className="hh-ular-modal-btn"
              onClick={() => {
                setWrongAksara(null);
                setPopupMode(null);
                setIsPaused(false);
              }}
            >
              Terusake Dolanan
            </button>
          </div>
        </div>
      )}

      {/* Pop-up Ronde Selesai */}
      {popupMode === "round_done" && (
        <div className="hh-ular-modal-overlay">
          <div className="hh-ular-modal-card">
            <h2 className="hh-ular-modal-title">
              Ronde {currentRound.round} Rampung!
            </h2>
            <p className="hh-ular-modal-body">
              Hebat! Kabeh Aksara Murda ing ronde iki wis kasil dipangan.
              <br />
              Skor saiki: <strong>{score}</strong>
            </p>
            <button
              type="button"
              className="hh-ular-modal-btn"
              onClick={() => startRound(roundIndex + 1)}
            >
              Lanjut Ronde {currentRound.round + 1}
            </button>
          </div>
        </div>
      )}

      {/* Pop-up Game Selesai */}
      {popupMode === "game_done" && (
        <div className="hh-ular-modal-overlay">
          <div className="hh-ular-modal-card">
            <h2 className="hh-ular-modal-title">
              Sugeng! Mini Game Ula Rampung
            </h2>
            <p className="hh-ular-modal-body">
              Sampeyan wis ngrampungake kabeh 5 ronde dolanan ula Aksara Murda!
              <br />
              Total Skor Sampeyan: <strong>{score}</strong>
            </p>
            <div className="hh-ular-modal-actions">
              <button
                type="button"
                className="hh-ular-modal-btn"
                onClick={() => router.push("/intro/babak3")}
              >
                Lanjut menyang Babak 3
              </button>
              <button
                type="button"
                className="hh-ular-modal-btn is-secondary"
                onClick={() => {
                  setScore(0);
                  startRound(0);
                }}
              >
                Dolanan Maneh
              </button>
              <button
                type="button"
                className="hh-ular-modal-btn is-secondary"
                onClick={() => router.push("/menu")}
              >
                Bali menyang Menu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Konfirmasi Metu */}
      <ExitConfirmModal
        isOpen={showExitConfirm}
        onConfirm={() => router.push("/menu")}
        onCancel={() => {
          setShowExitConfirm(false);
          if (popupMode === null) setIsPaused(false);
        }}
      />

      <FullscreenPrompt />
    </main>
  );
}
