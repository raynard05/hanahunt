"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import GameTopBar from "@/components/topbar/Topbar";
import ExitConfirmModal from "@/components/exit/ExitConfirmModal";
import FullscreenPrompt from "@/components/fullscreen/FullscreenPrompt";
import {
  BABAK3_ROUNDS_DATA,
  Babak3Option,
  DAUN_ASSETS,
} from "./babak3-data";
import "./babak3.css";

interface LeafItem {
  id: string;
  src: string;
  xPct: number;
  yPct: number;
  rotate: number;
  swept: boolean;
  pushX: number;
  pushY: number;
  pushRot: number;
}

function generateRoundLeaves(centerX: number, centerY: number): LeafItem[] {
  const leaves: LeafItem[] = [];
  for (let i = 0; i < 16; i++) {
    const src = DAUN_ASSETS[i % DAUN_ASSETS.length];
    const offsetX = (Math.random() - 0.5) * 26;
    const offsetY = (Math.random() - 0.5) * 28;
    leaves.push({
      id: `leaf-${i}-${Math.random().toString(36).slice(2, 6)}`,
      src,
      xPct: Math.max(10, Math.min(88, centerX + offsetX)),
      yPct: Math.max(12, Math.min(84, centerY + offsetY)),
      rotate: Math.floor(Math.random() * 360),
      swept: false,
      pushX: 0,
      pushY: 0,
      pushRot: 0,
    });
  }
  return leaves;
}

export default function Babak3Page() {
  const router = useRouter();

  const [roundIndex, setRoundIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chances, setChances] = useState(2);

  const [aksaraPos, setAksaraPos] = useState<{ xPct: number; yPct: number }>({
    xPct: 48,
    yPct: 48,
  });
  const [leaves, setLeaves] = useState<LeafItem[]>([]);
  const [isHoldingBroom, setIsHoldingBroom] = useState(false);
  const [broomPos, setBroomPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  const [popupState, setPopupState] = useState<
    "intro" | "question" | "correct" | "wrong" | "selesai" | null
  >("intro");
  const [selectedOption, setSelectedOption] = useState<Babak3Option | null>(
    null
  );
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const fieldRef = useRef<HTMLDivElement | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastSweepSoundRef = useRef<number>(0);

  const setupRound = useCallback((idx: number) => {
    const cx = 30 + Math.random() * 40;
    const cy = 30 + Math.random() * 38;
    setRoundIndex(idx);
    setChances(2);
    setAksaraPos({ xPct: cx, yPct: cy });
    setLeaves(generateRoundLeaves(cx, cy));
    setSelectedOption(null);
  }, []);

  useEffect(() => {
    setupRound(0);
  }, [setupRound]);

  const playSweepSound = useCallback(() => {
    const nowMs = Date.now();
    if (nowMs - lastSweepSoundRef.current < 130) return;
    lastSweepSoundRef.current = nowMs;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const bufferSize = ctx.sampleRate * 0.08;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1400;
      filter.Q.value = 1.2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    } catch {
      // Ignore audio errors
    }
  }, []);

  const sweepAt = useCallback(
    (clientX: number, clientY: number) => {
      const field = fieldRef.current;
      if (!field) return;
      const rect = field.getBoundingClientRect();
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        return;
      }

      const vx = clientX - lastPointerRef.current.x;
      const vy = clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: clientX, y: clientY };

      const dirX = vx === 0 ? (Math.random() - 0.5) * 2 : Math.sign(vx);
      const dirY = vy === 0 ? (Math.random() - 0.5) * 2 : Math.sign(vy);

      const pointerXPct = ((clientX - rect.left) / rect.width) * 100;
      const pointerYPct = ((clientY - rect.top) / rect.height) * 100;

      let anySwept = false;
      setLeaves((prev) =>
        prev.map((leaf) => {
          if (leaf.swept) return leaf;
          const dist = Math.hypot(leaf.xPct - pointerXPct, leaf.yPct - pointerYPct);
          if (dist < 11) {
            anySwept = true;
            return {
              ...leaf,
              swept: true,
              pushX: dirX * (10 + Math.random() * 14),
              pushY: dirY * (10 + Math.random() * 14),
              pushRot: dirX * (45 + Math.random() * 90),
            };
          }
          return leaf;
        })
      );

      if (anySwept) {
        playSweepSound();
      }
    },
    [playSweepSound]
  );

  useEffect(() => {
    if (!isHoldingBroom) return;

    const handleMove = (e: PointerEvent) => {
      setBroomPos({ x: e.clientX, y: e.clientY });
      sweepAt(e.clientX, e.clientY);
    };

    const handleUp = () => {
      setIsHoldingBroom(false);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [isHoldingBroom, sweepAt]);

  const sweptCount = leaves.filter((l) => l.swept).length;
  const isAksaraRevealed = sweptCount >= 12;
  const currentRound = BABAK3_ROUNDS_DATA[roundIndex];

  const handleSelectOption = (opt: Babak3Option) => {
    setSelectedOption(opt);
    if (opt.isCorrect) {
      setScore((s) => s + 5);
      setPopupState("correct");
    } else {
      const nextChances = chances - 1;
      setChances(nextChances);
      setPopupState("wrong");
    }
  };

  const handleNextAfterFeedback = () => {
    if (popupState === "wrong" && chances > 0) {
      setPopupState("question");
      return;
    }

    if (roundIndex >= BABAK3_ROUNDS_DATA.length - 1) {
      setPopupState("selesai");
    } else {
      setupRound(roundIndex + 1);
      setPopupState(null);
    }
  };

  return (
    <main className="hh-babak3-viewport">
      <div className="hh-babak3-bg" />

      <div className="hh-babak3-topbar-wrap">
        <GameTopBar
          score={score}
          onHomeClick={() => setShowExitConfirm(true)}
        />
      </div>

      {/* HUD */}
      <div className="hh-babak3-hud">
        <p className="hh-babak3-hud-text">
          {isAksaraRevealed
            ? `Aksara Murda "${currentRound.aksaraName}" wis ketemu! Klik aksarane kanggo nyusun ukara.`
            : "Tahan (hold) sapu ing sisih tengen banjur saponana godhong-godhong nganti Aksara Murda katon!"}
        </p>
        <div className="hh-babak3-hud-right">
          <div className="hh-babak3-round-pill">
            Ronde {currentRound.round} / {BABAK3_ROUNDS_DATA.length}
          </div>
          <div className="hh-babak3-hearts" title={`Sisa Kesempatan: ${chances}`}>
            {[1, 2].map((h) => (
              <Heart
                key={h}
                fill={h <= chances ? "#ff4d4d" : "none"}
                className={`hh-babak3-heart ${h > chances ? "is-empty" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Area Lapangan */}
      <div ref={fieldRef} className="hh-babak3-field">
        {/* Aksara Murda Tersembunyi */}
        <button
          type="button"
          className={`hh-babak3-hidden-aksara ${
            isAksaraRevealed ? "is-revealed" : ""
          }`}
          style={{
            left: `${aksaraPos.xPct}%`,
            top: `${aksaraPos.yPct}%`,
          }}
          onClick={() => {
            if (isAksaraRevealed && popupState === null) {
              setPopupState("question");
            }
          }}
          aria-label={`Aksara Murda ${currentRound.aksaraName}`}
        >
          <span className="hh-babak3-aksara-java">
            {currentRound.aksaraJava}
          </span>
          <span className="hh-babak3-aksara-name">
            {currentRound.aksaraName}
          </span>
        </button>

        {/* Tumpukan Daun */}
        {leaves.map((leaf) => (
          <img
            key={leaf.id}
            src={leaf.src}
            alt=""
            draggable={false}
            className="hh-babak3-leaf"
            style={{
              left: `${leaf.xPct}%`,
              top: `${leaf.yPct}%`,
              opacity: leaf.swept ? 0 : 1,
              transform: leaf.swept
                ? `translate(calc(-50% + ${leaf.pushX}vw), calc(-50% + ${leaf.pushY}vh)) rotate(${leaf.rotate + leaf.pushRot}deg) scale(0.85)`
                : `translate(-50%, -50%) rotate(${leaf.rotate}deg)`,
            }}
          />
        ))}
      </div>

      {/* Sapu (Default di pinggir kanan, hold untuk melayang & menyapu) */}
      <img
        src="/assets/babak3/sapu.webp"
        alt="Sapu"
        draggable={false}
        className={`hh-babak3-broom ${
          isHoldingBroom ? "is-holding" : "is-idle"
        }`}
        style={
          isHoldingBroom
            ? { left: `${broomPos.x}px`, top: `${broomPos.y}px` }
            : undefined
        }
        onPointerDown={(e) => {
          if (popupState !== null || showExitConfirm) return;
          e.preventDefault();
          lastPointerRef.current = { x: e.clientX, y: e.clientY };
          setBroomPos({ x: e.clientX, y: e.clientY });
          setIsHoldingBroom(true);
        }}
      />

      {/* Pop-up Kalimat Perintah */}
      {popupState === "intro" && (
        <div className="hh-babak3-modal-overlay">
          <div className="hh-babak3-modal-card">
            <h2 className="hh-babak3-modal-title">Babak 3: Nyapu Godhong</h2>
            <p className="hh-babak3-modal-body">
              “Saponana godhong-godhong ing lapangan iki! Temokna lan kumpulna
              Aksara Murda sing ana ing ngisore. Sawise kuwi, gawea ukara saka
              aksara murda sing wis koktemokake kanthi bener!”
            </p>
            <button
              type="button"
              className="hh-babak3-modal-btn"
              onClick={() => setPopupState(null)}
            >
              Miwiti Dolanan
            </button>
          </div>
        </div>
      )}

      {/* Pop-up Soal Menyusun / Memilih Kalimat */}
      {popupState === "question" && (
        <div className="hh-babak3-modal-overlay">
          <div className="hh-babak3-modal-card">
            <div className="hh-babak3-modal-aksara-badge">
              <span className="hh-babak3-modal-aksara-java">
                {currentRound.aksaraJava}
              </span>
              <span className="hh-babak3-modal-aksara-name">
                Aksara Murda &quot;{currentRound.aksaraName}&quot;
              </span>
            </div>
            <p className="hh-babak3-modal-body">{currentRound.promptText}</p>
            <div className="hh-babak3-options">
              {currentRound.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="hh-babak3-option-btn"
                  onClick={() => handleSelectOption(opt)}
                >
                  {opt.javanese}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Jawaban Benar */}
      {popupState === "correct" && selectedOption && (
        <div
          className="hh-babak3-modal-overlay"
          onClick={handleNextAfterFeedback}
        >
          <div
            className="hh-babak3-status-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="/assets/popup/benar.webp"
              alt="Bener"
              className="hh-babak3-status-img"
            />
            <button
              type="button"
              className="hh-babak3-modal-btn"
              onClick={handleNextAfterFeedback}
            >
              {roundIndex >= BABAK3_ROUNDS_DATA.length - 1
                ? "Deleng Asil Akhir"
                : "Lanjut Ronde Sabanjure"}
            </button>
          </div>
        </div>
      )}

      {/* Pop-up Jawaban Salah */}
      {popupState === "wrong" && (
        <div
          className="hh-babak3-modal-overlay"
          onClick={handleNextAfterFeedback}
        >
          <div
            className="hh-babak3-status-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="/assets/popup/salah.webp"
              alt="Salah"
              className="hh-babak3-status-img"
            />
            <button
              type="button"
              className="hh-babak3-modal-btn"
              onClick={handleNextAfterFeedback}
            >
              {chances > 0
                ? "Coba Maneh"
                : roundIndex >= BABAK3_ROUNDS_DATA.length - 1
                  ? "Deleng Asil Akhir"
                  : "Lanjut Ronde Sabanjure"}
            </button>
          </div>
        </div>
      )}

      {/* Pop-up Babak 3 Selesai */}
      {popupState === "selesai" && (
        <div className="hh-babak3-modal-overlay">
          <div className="hh-babak3-modal-card">
            <h2 className="hh-babak3-modal-title">Sugeng! Babak 3 Rampung</h2>
            <p className="hh-babak3-modal-body">
              Sampeyan wis ngrampungake kabeh 8 ronde nyapu godhong lan nyusun
              ukara Aksara Murda!
              <br />
              Total Skor Sampeyan: <strong>{score}</strong>
            </p>
            <button
              type="button"
              className="hh-babak3-modal-btn"
              onClick={() => router.push("/menu")}
            >
              Bali menyang Menu Utama
            </button>
          </div>
        </div>
      )}

      <ExitConfirmModal
        isOpen={showExitConfirm}
        onConfirm={() => router.push("/menu")}
        onCancel={() => setShowExitConfirm(false)}
      />

      <FullscreenPrompt />
    </main>
  );
}
