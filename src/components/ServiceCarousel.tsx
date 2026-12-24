"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./ServiceCarousel.module.css";

function cardStep(track: HTMLUListElement) {
  const [first, second] = track.children;
  if (!first || !second) return 0;
  return (
    second.getBoundingClientRect().left - first.getBoundingClientRect().left
  );
}

export function ServiceCarousel({
  heading,
  children,
}: {
  heading: ReactNode;
  children: ReactNode;
}) {
  const carousel = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const pin = useRef({ top: 0, travel: 0, width: 0, stops: 0 });

  useEffect(() => {
    const root = carousel.current;
    const sticky = frame.current;
    const list = track.current;
    if (!root || !sticky || !list) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const items = Array.from(list.children) as HTMLElement[];

    // Smoothed per-card state for silky damped 3D popup motion
    const currentDepth: number[] = items.map((_, i) => (i === 0 ? 1 : 0));
    const currentDir: number[] = items.map((_, i) => (i === 0 ? 0 : 1));
    let targetLeft = list.scrollLeft;
    let currentLeft = list.scrollLeft;
    let raf = 0;

    const applyCardVars = () => {
      items.forEach((item, i) => {
        item.style.setProperty("--depth", currentDepth[i].toFixed(4));
        item.style.setProperty("--dir", currentDir[i].toFixed(4));
        item.dataset.focused = String(currentDepth[i] > 0.72);
      });
    };

    const tick = () => {
      raf = 0;
      if (reducedMotion.matches) {
        items.forEach((_, i) => {
          currentDepth[i] = 1;
          currentDir[i] = 0;
        });
        applyCardVars();
        return;
      }

      const { travel } = pin.current;
      let moving = false;

      // Smoothly lerp horizontal track when scroll-driven
      if (travel > 0) {
        const diffLeft = targetLeft - currentLeft;
        if (Math.abs(diffLeft) > 0.35) {
          currentLeft += diffLeft * 0.14;
          list.scrollLeft = currentLeft;
          moving = true;
        } else if (Math.abs(diffLeft) > 0) {
          currentLeft = targetLeft;
          list.scrollLeft = currentLeft;
        }
      } else {
        currentLeft = list.scrollLeft;
      }

      // Compute exact center-based proximity for each card
      const center = list.scrollLeft + list.clientWidth / 2;
      const step = cardStep(list) || list.clientWidth || 1;

      items.forEach((item, i) => {
        const itemCenter = item.offsetLeft + item.offsetWidth / 2;
        const delta = (itemCenter - center) / step;
        const dist = Math.abs(delta);
        // Bell-curve falloff so the centered card pops boldly forward
        const raw = Math.max(0, 1 - dist * 0.92);
        const targetD = raw * raw * (3 - 2 * raw); // smoothstep easing
        const targetDir = Math.max(-1, Math.min(1, delta));

        const dGap = targetD - currentDepth[i];
        const dirGap = targetDir - currentDir[i];

        if (Math.abs(dGap) > 0.002) {
          currentDepth[i] += dGap * 0.18;
          moving = true;
        } else {
          currentDepth[i] = targetD;
        }

        if (Math.abs(dirGap) > 0.002) {
          currentDir[i] += dirGap * 0.18;
          moving = true;
        } else {
          currentDir[i] = targetDir;
        }
      });

      applyCardVars();
      if (moving) raf = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const followPage = () => {
      const { top, travel, width } = pin.current;
      if (!travel) return;
      const offset = top - root.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, offset / travel));
      targetLeft = progress * width;
      wake();
    };

    const measure = () => {
      const width = Math.max(0, list.scrollWidth - list.clientWidth);
      const step = cardStep(list);
      const stops = step ? Math.round(width / step) : 0;
      const top = Number.parseFloat(getComputedStyle(sticky).top) || 0;
      const viewport = window.innerHeight;
      const fits = sticky.offsetHeight + top + 16 <= viewport;
      const travel =
        !reducedMotion.matches && fits && stops > 0
          ? Math.round(stops * Math.min(viewport * 0.56, 520))
          : 0;

      pin.current = { top, travel, width, stops };
      root.dataset.scrollDriven = String(travel > 0);
      root.style.setProperty("--scroll-distance", `${travel}px`);

      followPage();
      if (travel > 0) {
        currentLeft = targetLeft;
        list.scrollLeft = currentLeft;
      }
      wake();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(sticky);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", followPage, { passive: true });
    reducedMotion.addEventListener("change", measure);
    list.addEventListener("scroll", wake, { passive: true });
    wake();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", followPage);
      reducedMotion.removeEventListener("change", measure);
      list.removeEventListener("scroll", wake);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={carousel} className={styles.carousel}>
      <div ref={frame} className={styles.frame}>
        <div className={styles.heading}>{heading}</div>
        <ul
          ref={track}
          id="service-cards"
          role="list"
          aria-label="Services"
          className={styles.track}
          tabIndex={0}
          onKeyDown={(event) => {
            const root = carousel.current;
            const list = track.current;
            if (
              !root ||
              !list ||
              event.target !== event.currentTarget ||
              event.altKey ||
              event.ctrlKey ||
              event.metaKey ||
              event.shiftKey
            )
              return;
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const step = cardStep(list);
            if (!step) return;
            const dir = event.key === "ArrowLeft" ? -1 : 1;
            const { top, travel, width, stops } = pin.current;
            if (travel && stops > 0) {
              const offset = top - root.getBoundingClientRect().top;
              const current = Math.round((offset / travel) * stops);
              const next = Math.max(0, Math.min(stops, current + dir));
              window.scrollBy({
                top: (next / stops) * travel - offset,
                behavior: "smooth",
              });
            } else {
              const current = Math.round(list.scrollLeft / step);
              list.scrollTo({
                left: Math.max(0, Math.min(width, (current + dir) * step)),
                behavior: "smooth",
              });
            }
          }}
        >
          {children}
        </ul>
      </div>
    </div>
  );
}
