"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import FullscreenPrompt from "@/components/fullscreen/FullscreenPrompt";
import Topbar from "@/components/topbar/Topbar";
import FallingLeaves from "@/components/leaves/FallingLeaves";
import ExitConfirmModal from "@/components/exit/ExitConfirmModal";
import { BABAK2_ROUNDS_DATA, Babak2Option } from "./babak2-data";
import "./babak2.css";

export default function PanahanBabak2Page() {
  const router = useRouter();

  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chances, setChances] = useState(2); // 2 kali kesempatan menjawab per ronde
  const [selectedOption, setSelectedOption] = useState<Babak2Option | null>(null);
  const [popupState, setPopupState] = useState<
    "benar" | "salah" | "keterangan" | "selesai" | null
  >(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const currentRound = BABAK2_ROUNDS_DATA[currentRoundIndex] || BABAK2_ROUNDS_DATA[0];
  const transitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isTransitioningRef = useRef<boolean>(false);
  const isLoadedRef = useRef<boolean>(false);
  const isExitingRef = useRef<boolean>(false);

  // 1. Muat sesi babak 2 atau bawa skor dari babak 1
  useEffect(() => {
    try {
      const b1Raw = Number(localStorage.getItem("hh_babak1_score") || "0");
      const b1Score = Number.isNaN(b1Raw) ? 0 : b1Raw;
      const saved = localStorage.getItem("hh_session_babak2");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.currentRoundIndex === "number") {
          setCurrentRoundIndex(
            Math.min(parsed.currentRoundIndex, BABAK2_ROUNDS_DATA.length - 1)
          );
        }
        if (typeof parsed.chances === "number") {
          setChances(Math.min(Math.max(parsed.chances, 1), 2));
        }
        if (parsed.stage === "babak2" && typeof parsed.score === "number") {
          setScore(Math.max(parsed.score, b1Score));
        } else {
          setScore(b1Score);
        }
      } else {
        setScore(b1Score);
      }
    } catch {
      // Abaikan jika storage gagal dibaca
    } finally {
      isLoadedRef.current = true;
    }
  }, []);

  // 2. Simpan perubahan progress sesi babak 2
  useEffect(() => {
    if (!isLoadedRef.current || isExitingRef.current) return;
    try {
      localStorage.setItem(
        "hh_session_babak2",
        JSON.stringify({
          stage: "babak2",
          currentRoundIndex,
          score,
          chances,
          updatedAt: Date.now(),
        })
      );
    } catch {
      // Ignore
    }
  }, [currentRoundIndex, score, chances]);

  // Bersihkan timeout jika unmount
  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  // Konfirmasi keluar ke Menu Utama
  const handleConfirmExit = () => {
    isExitingRef.current = true;
    isLoadedRef.current = false;
    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = null;
    }
    try {
      localStorage.removeItem("hh_session_babak2");
      localStorage.removeItem("hh_session_babak1");
      localStorage.removeItem("hh_babak1_score");
    } catch {
      // Ignore
    }
    setCurrentRoundIndex(0);
    setScore(0);
    setChances(2);
    setSelectedOption(null);
    setPopupState(null);
    setShowExitConfirm(false);
    router.push("/menu");
  };

  // Klik salah satu dari 3 kartu
  const handleSelectCard = (option: Babak2Option) => {
    if (popupState || isTransitioningRef.current) return;

    isTransitioningRef.current = true;
    setSelectedOption(option);

    if (option.isCorrect) {
      // Bobot benar = 5
      setScore((prev) => prev + 5);
      setPopupState("benar");

      transitionTimeoutRef.current = setTimeout(() => {
        setPopupState("keterangan");
        isTransitioningRef.current = false;
      }, 1200);
    } else {
      // Bobot salah = 0, kurangi kesempatan
      const nextChances = chances - 1;
      setChances(nextChances);
      setPopupState("salah");

      transitionTimeoutRef.current = setTimeout(() => {
        setPopupState("keterangan");
        isTransitioningRef.current = false;
      }, 1500);
    }
  };

  // Aksi tombol pada popup keterangan
  const handleContinueFromKeterangan = () => {
    if (!selectedOption) return;

    // Jika benar atau kesempatan habis (chances <= 0), lanjut ke ronde berikutnya / selesai
    if (selectedOption.isCorrect || chances <= 0) {
      const isLastRound = currentRoundIndex >= BABAK2_ROUNDS_DATA.length - 1;
      if (isLastRound) {
        setSelectedOption(null);
        setPopupState("selesai");
      } else {
        setCurrentRoundIndex((prev) => prev + 1);
        setChances(2);
        setSelectedOption(null);
        setPopupState(null);
      }
    } else {
      // Masih ada sisa kesempatan, tutup popup agar pemain bisa memilih lagi
      setSelectedOption(null);
      setPopupState(null);
    }
  };

  return (
    <main className="hh-babak2-viewport">
      <FullscreenPrompt />

      {/* Topbar: Home, Skor tersimpan dari Babak 1, & AudioToggle */}
      <Topbar
        score={score}
        isTimerRunning={false}
        onHomeClick={() => setShowExitConfirm(true)}
      />

      {/* Question Tag di atas kartu */}
      <div className="hh-babak2-question-tag-wrap">
        <Image
          src="/assets/babak2/Question_tag.png"
          alt="Pitakonan Babak 2"
          width={1216}
          height={137}
          priority
          className="hh-babak2-question-tag-img"
        />
      </div>

      {/* 3 Kartu Pilihan per Ronde */}
      <div className="hh-babak2-cards-container">
        {currentRound.options.map((opt) => (
          <button
            key={`babak2-r${currentRound.round}-opt${opt.index}`}
            type="button"
            className="hh-babak2-card-btn"
            onClick={() => handleSelectCard(opt)}
            disabled={Boolean(popupState)}
            aria-label={opt.label}
          >
            <Image
              src={opt.image}
              alt={opt.label}
              width={400}
              height={520}
              priority
              className="hh-babak2-card-img"
            />
          </button>
        ))}
      </div>

      {/* Badge Ronde & 2 Kesempatan Menjawab */}
      <div className="hh-babak2-round-badge">
        <span className="hh-babak2-round-text">
          Ronde {currentRound.round} / {BABAK2_ROUNDS_DATA.length}
        </span>
        <div className="hh-babak2-hearts" title={`Sisa Kesempatan: ${chances}`}>
          {[1, 2].map((h) => (
            <span
              key={`heart-${h}`}
              className={`hh-babak2-heart ${h > chances ? "is-empty" : ""}`}
            >
              ♥
            </span>
          ))}
        </div>
      </div>

      {/* Pop Up Status: BENAR / SALAH */}
      {(popupState === "benar" || popupState === "salah") && (
        <div className="hh-babak2-status-overlay">
          <div className="hh-babak2-status-img-wrap">
            <Image
              src={
                popupState === "benar"
                  ? "/assets/popup/benar.webp"
                  : "/assets/popup/salah.webp"
              }
              alt={popupState === "benar" ? "Bener!" : "Salah!"}
              width={768}
              height={512}
              priority
              className="hh-babak2-status-img"
            />
          </div>
        </div>
      )}

      {/* Pop Up Keterangan sesuai pilihan kartu */}
      {popupState === "keterangan" && selectedOption && (
        <div className="hh-babak2-modal-overlay">
          <div className="hh-babak2-modal-card">
            <div className="hh-babak2-modal-card-img-wrap">
              <Image
                src={selectedOption.image}
                alt={selectedOption.label}
                width={200}
                height={260}
                priority
                className="hh-babak2-modal-card-img"
              />
            </div>
            <h2
              className={`hh-babak2-modal-title ${
                selectedOption.isCorrect ? "is-correct" : "is-wrong"
              }`}
            >
              {selectedOption.popupTitle}
            </h2>
            <p className="hh-babak2-modal-body">{selectedOption.popupText}</p>
            <button
              type="button"
              className="hh-babak2-modal-btn"
              onClick={handleContinueFromKeterangan}
            >
              {!selectedOption.isCorrect && chances > 0
                ? "Coba Maneh"
                : currentRoundIndex >= BABAK2_ROUNDS_DATA.length - 1
                  ? "Rampung"
                  : "Lanjut menyang Ronde Sabanjure"}
            </button>
          </div>
        </div>
      )}

      {/* Pop Up Babak 2 Selesai -> Ajakan Mini Game Ular */}
      {popupState === "selesai" && (
        <div className="hh-babak2-modal-overlay">
          <div className="hh-babak2-modal-card">
            <h2 className="hh-babak2-modal-title">Sugeng! Babak 2 Rampung</h2>
            <p className="hh-babak2-modal-body">
              Sampeyan wis ngrampungake kabeh 5 ronde milih gambar Aksara Murda!
              <br />
              Total Skor Sampeyan: <strong>{score}</strong>
              <br />
              <br />
              Ayo terusake menyang <strong>Mini Game Ula</strong>! Ing dolanan iki,
              sampeyan kudu ngarahake ula supaya mung mangan{" "}
              <strong>Aksara Murda</strong> wae lan aja nganti mangan{" "}
              <strong>Aksara Legena</strong>.
            </p>
            <button
              type="button"
              className="hh-babak2-modal-btn"
              onClick={() => {
                localStorage.removeItem("hh_session_babak2");
                router.push("/ular");
              }}
            >
              Mainake Game Ula
            </button>
          </div>
        </div>
      )}

      {/* Daun Berjatuhan di Lapisan Paling Atas */}
      <FallingLeaves className="hh-babak2-leaves" />

      {/* Pop Up Konfirmasi Metu Saka Game */}
      <ExitConfirmModal
        isOpen={showExitConfirm}
        onConfirm={handleConfirmExit}
        onCancel={() => setShowExitConfirm(false)}
      />
    </main>
  );
}

