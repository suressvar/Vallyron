"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import s from "./Footer.module.css";

const letters = Array.from("Vallyron");

export function WordmarkReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={s.large}
      data-visible={visible}
      aria-hidden="true"
    >
      {letters.map((char, index) => (
        <span
          key={`${char}-${index}`}
          className={s.letter}
          style={{ "--i": index } as CSSProperties}
        >
          {char}
        </span>
      ))}
    </div>
  );
}
