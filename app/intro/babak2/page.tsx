"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import AudioToggle from "@/components/audio/AudioToggle";
import FullscreenPrompt from "@/components/fullscreen/FullscreenPrompt";
import FallingLeaves from "@/components/leaves/FallingLeaves";
import ExitConfirmModal from "@/components/exit/ExitConfirmModal";
import "./intro-babak2.css";

export default function IntroBabak2Page() {
  const router = useRouter();

  const [isRevealed, setIsRevealed] = useState(false);
  const [coverMounted, setCoverMounted] = useState(true);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Simpan progress bahwa player sudah mencapai / sedang di babak 2
  useEffect(() => {
    try {
      const existing = localStorage.getItem("hh_session_babak2");
      if (!existing) {
        localStorage.setItem(
          "hh_session_babak2",
          JSON.stringify({
            stage: "intro",
            currentRoundIndex: 0,
            score: 0,
            timerSeconds: 1800,
            chances: 3,
            updatedAt: Date.now(),
          })
        );
      }
    } catch {
      // Abaikan jika storage disabled
    }
  }, []);

  const handleConfirmExit = () => {
    try {
      localStorage.removeItem("hh_session_babak2");
    } catch {
      // Ignore
    }
    setShowExitConfirm(false);
    router.push("/menu");
  };

  useEffect(() => {
    const revealTimer = setTimeout(() => {
      setIsRevealed(true);
    }, 1500);

    const unmountTimer = setTimeout(() => {
      setCoverMounted(false);
    }, 3300);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  return (
    <main className="hh-intro2-viewport">
      {/* Fullscreen Guard untuk Landscape */}
      <FullscreenPrompt />

      {/* Animasi Opening: cover.webp menutup lalu bergeser ke atas */}
      {coverMounted && (
        <div
          className={`hh-intro2-opening-cover ${isRevealed ? "is-revealed" : ""}`}
          aria-hidden="true"
        />
      )}

      {/* Pojok Kiri Atas: Tombol Home (Membuka dialog konfirmasi keluar) */}
      <button
        type="button"
        id="hh-intro2-btn-home"
        className="hh-intro2-home-btn"
        onClick={() => setShowExitConfirm(true)}
        aria-label="Bali menyang Menu Utama"
        title="Bali menyang Menu Utama"
      >
        <Image
          src="/assets/main/button_rev/home.png"
          alt="Home Button"
          width={80}
          height={80}
          priority
          className="hh-intro2-home-img"
        />
      </button>

      {/* Pojok Kanan Atas: Grup Tombol Sound Toggle & Tombol Right (Next) */}
      <div className="hh-intro2-top-right-group">
        <AudioToggle className="hh-intro2-sound-btn" />
        <button
          type="button"
          id="hh-intro2-btn-next"
          className="hh-intro2-next-btn"
          onClick={() => {
            router.push("/panahan/babak2");
          }}
          aria-label="Lanjut menyang Babak 2"
          title="Lanjut menyang Babak 2"
        >
          <Image
            src="/assets/main/button_rev/right.png"
            alt="Tombol Lanjut"
            width={80}
            height={80}
            priority
            className="hh-intro2-next-img"
          />
        </button>
      </div>

      {/* Konten Utama Intro Babak 2 */}
      <div className="hh-intro2-content">
        {/* Title Babak 2 dari assets/sinopsis/babak2/title.webp */}
        <div className="hh-intro2-title-wrap">
          <Image
            src="/assets/sinopsis/babak2/title.webp"
            alt="Judul Babak 2"
            width={888}
            height={109}
            priority
            className="hh-intro2-title-img"
          />
        </div>

        {/* Deskripsi / Papan Sinopsis Babak 2 dari assets/sinopsis/babak2/desc.webp */}
        <div className="hh-intro2-desc-wrap">
          <Image
            src="/assets/sinopsis/babak2/desc.webp"
            alt="Sinopsis Babak 2"
            width={1683}
            height={947}
            priority
            className="hh-intro2-desc-img"
          />
        </div>
      </div>

      {/* Pojok Kanan Bawah: Logo Hana Hunt */}
      <div className="hh-intro2-logo-wrap" aria-hidden="true">
        <Image
          src="/assets/main/patung.webp"
          alt="Hana Hunt Logo"
          width={320}
          height={320}
          priority
          className="hh-intro2-logo-img"
        />
      </div>

      {/* Animasi Daun Berjatuhan di Lapisan Paling Atas */}
      <FallingLeaves className="hh-intro2-leaves" />

      {/* Pop Up Konfirmasi Metu Saka Game (Jawa Ngoko) */}
      <ExitConfirmModal
        isOpen={showExitConfirm}
        onConfirm={handleConfirmExit}
        onCancel={() => setShowExitConfirm(false)}
      />
    </main>
  );
}

