"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import AudioToggle from "@/components/audio/AudioToggle";
import FullscreenPrompt from "@/components/fullscreen/FullscreenPrompt";
import FallingLeaves from "@/components/leaves/FallingLeaves";
import ExitConfirmModal from "@/components/exit/ExitConfirmModal";
import "./intro-babak3.css";

export default function IntroBabak3Page() {
  const router = useRouter();

  const [isRevealed, setIsRevealed] = useState(false);
  const [coverMounted, setCoverMounted] = useState(true);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const handleConfirmExit = () => {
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
    <main className="hh-intro3-viewport">
      {/* Fullscreen Guard untuk Landscape */}
      <FullscreenPrompt />

      {/* Animasi Opening: cover.webp menutup lalu bergeser ke atas */}
      {coverMounted && (
        <div
          className={`hh-intro3-opening-cover ${isRevealed ? "is-revealed" : ""}`}
          aria-hidden="true"
        />
      )}

      {/* Pojok Kiri Atas: Tombol Home (Membuka dialog konfirmasi keluar) */}
      <button
        type="button"
        id="hh-intro3-btn-home"
        className="hh-intro3-home-btn"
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
          className="hh-intro3-home-img"
        />
      </button>

      {/* Pojok Kanan Atas: Grup Tombol Sound Toggle & Tombol Right (Next) */}
      <div className="hh-intro3-top-right-group">
        <AudioToggle className="hh-intro3-sound-btn" />
        <button
          type="button"
          id="hh-intro3-btn-next"
          className="hh-intro3-next-btn"
          onClick={() => {
            router.push("/babak3");
          }}
          aria-label="Lanjut menyang Babak 3"
          title="Lanjut menyang Babak 3"
        >
          <Image
            src="/assets/main/button_rev/right.png"
            alt="Tombol Lanjut"
            width={80}
            height={80}
            priority
            className="hh-intro3-next-img"
          />
        </button>
      </div>

      {/* Konten Utama Intro Babak 3 */}
      <div className="hh-intro3-content">
        {/* Title Babak 3 dari assets/sinopsis/babak3/title.webp */}
        <div className="hh-intro3-title-wrap">
          <Image
            src="/assets/sinopsis/babak3/title.webp"
            alt="Judul Babak 3"
            width={888}
            height={109}
            priority
            className="hh-intro3-title-img"
          />
        </div>

        {/* Deskripsi / Papan Sinopsis Babak 3 dari assets/sinopsis/babak3/desc.webp */}
        <div className="hh-intro3-desc-wrap">
          <Image
            src="/assets/sinopsis/babak3/desc.webp"
            alt="Sinopsis Babak 3"
            width={1683}
            height={947}
            priority
            className="hh-intro3-desc-img"
          />
        </div>
      </div>

      {/* Pojok Kanan Bawah: Logo Hana Hunt */}
      <div className="hh-intro3-logo-wrap" aria-hidden="true">
        <Image
          src="/assets/main/patung.webp"
          alt="Hana Hunt Logo"
          width={320}
          height={320}
          priority
          className="hh-intro3-logo-img"
        />
      </div>

      {/* Animasi Daun Berjatuhan di Lapisan Paling Atas */}
      <FallingLeaves className="hh-intro3-leaves" />

      {/* Pop Up Konfirmasi Metu Saka Game (Jawa Ngoko) */}
      <ExitConfirmModal
        isOpen={showExitConfirm}
        onConfirm={handleConfirmExit}
        onCancel={() => setShowExitConfirm(false)}
      />
    </main>
  );
}
