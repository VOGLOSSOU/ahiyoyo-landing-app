"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Remonter en haut de la page"
      className="fixed bottom-[5.5rem] right-6 md:bottom-24 md:right-7 z-40 w-11 h-11 rounded-full bg-paper-alt border border-ink/10 text-ink flex items-center justify-center shadow-lg shadow-black/15 hover:-translate-y-0.5 transition"
    >
      <i className="fa-solid fa-arrow-up" />
    </button>
  );
}