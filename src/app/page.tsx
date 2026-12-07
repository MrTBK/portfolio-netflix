"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { asset } from "@/lib/asset";

export default function IntroPage() {
  const [animating, setAnimating] = useState(false);
  const router = useRouter();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (animating) return;
    setAnimating(true);
    try {
      const audio = new Audio(asset("/sites/sumanthsamala/netflix-sound.a13a4aedfb5da5a27f04.mp3"));
      audio.play().catch(() => {});
    } catch {}

    timerRef.current = setTimeout(() => {
      router.push("/browse/");
    }, 2200);
  };

  return (
    <div className="netflix-container select-none">
      <Link
        href="/browse/"
        onClick={handleClick}
        className="cursor-pointer block"
        id="intro-logo-link"
      >
        <img
          src={asset("/sites/sumanthsamala/aziz-tabakh-logo.png")}
          alt="AZIZ TABAKH"
          className={`netflix-logo ${animating ? "animate" : ""}`}
        />
      </Link>
    </div>
  );
}
