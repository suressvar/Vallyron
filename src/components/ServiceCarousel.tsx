"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./ServiceCarousel.module.css";

function cardStep(track: HTMLUListElement) {
  const [first, second] = track.children;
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
  const [{ current, last }, setPosition] = useState({ current: 0, last: 0 });

  useEffect(() => {
    const root = carousel.current;
    const sticky = frame.current;
    const list = track.current;
    if (!root || !sticky || !list) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let previousStop = -1;
    let previousBoundary = false;
    let drivenLeft = list.scrollLeft;

    const followPage = () => {
      const { top, travel, width, stops } = pin.current;
      if (!travel) return;
      const offset = top - root.getBoundingClientRect().top;
      const next = Math.min(
        stops,
        Math.max(0, Math.round((offset / travel) * stops)),
      );
      const boundary = offset <= 0 || offset >= travel;
      if (next === previousStop && boundary === previousBoundary) return;

      previousStop = next;
      previousBoundary = boundary;
      drivenLeft = (next / stops) * width;
      list.scrollTo({
        left: drivenLeft,
        behavior: boundary ? "instant" : "smooth",
      });
    };

    const readPosition = () => {
      const step = cardStep(list);
      if (!step) return;
      const last = Math.round((list.scrollWidth - list.clientWidth) / step);
      const current = Math.min(
        last,
        Math.max(0, Math.round(list.scrollLeft / step)),
      );
      setPosition((position) =>
        position.current === current && position.last === last
          ? position
          : { current, last },
      );
    };

    const settleTrack = () => {
      const { top, travel, width } = pin.current;
      if (!travel || Math.abs(list.scrollLeft - drivenLeft) <= 1) return;

      const offset = top - root.getBoundingClientRect().top;
      if (offset < 0 || offset > travel) return;
      drivenLeft = list.scrollLeft;
      window.scrollBy({
        top: (list.scrollLeft / width) * travel - offset,
        behavior: "instant",
      });
    };

    const measure = () => {
      const width = list.scrollWidth - list.clientWidth;
      const step = cardStep(list);
      const stops = step ? Math.round(width / step) : 0;
      const top = Number.parseFloat(getComputedStyle(sticky).top);
      const viewport = window.innerHeight;
      const fits = sticky.offsetHeight + 2 * top <= viewport;
      const travel =
        !reducedMotion.matches && fits && stops > 0
          ? Math.round(stops * Math.min(viewport * 0.48, 440))
          : 0;

      pin.current = { top, travel, width, stops };
      root.dataset.scrollDriven = String(travel > 0);
      root.style.setProperty("--scroll-distance", `${travel}px`);
      previousStop = -1;
      followPage();
      readPosition();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(sticky);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", followPage, { passive: true });
    reducedMotion.addEventListener("change", measure);
    list.addEventListener("scroll", readPosition, { passive: true });
    list.addEventListener("scrollend", settleTrack);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", followPage);
      reducedMotion.removeEventListener("change", measure);
      list.removeEventListener("scroll", readPosition);
      list.removeEventListener("scrollend", settleTrack);
    };
  }, []);

  function goTo(index: number) {
    const root = carousel.current;
    const list = track.current;
    const next = Math.min(last, Math.max(0, index));
    if (!root || !list || next === current) return;

    const { top, travel } = pin.current;
    const offset = top - root.getBoundingClientRect().top;
    if (travel && offset >= -1 && offset <= travel + 1) {
      window.scrollBy({
        top: (next / last) * travel - offset,
        behavior: "smooth",
      });
    } else {
      list.scrollTo({ left: next * cardStep(list) });
    }
  }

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
          data-enhanced={last > 0}
          tabIndex={0}
          onKeyDown={(event) => {
            if (
              event.target !== event.currentTarget ||
              event.altKey ||
              event.ctrlKey ||
              event.metaKey ||
              event.shiftKey
            )
              return;
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              goTo(current + (event.key === "ArrowLeft" ? -1 : 1));
            }
          }}
        >
          {children}
        </ul>
        {last > 0 && (
          <div className={styles.controls}>
            <div className={styles.positions}>
              {Array.from({ length: last + 1 }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to position ${index + 1} of ${last + 1}`}
                  aria-controls="service-cards"
                  aria-current={current === index ? "true" : undefined}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
            <div className={styles.arrows}>
              <button
                type="button"
                aria-label="Previous service"
                aria-controls="service-cards"
                aria-disabled={current === 0}
                onClick={() => goTo(current - 1)}
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                aria-label="Next service"
                aria-controls="service-cards"
                aria-disabled={current === last}
                onClick={() => goTo(current + 1)}
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
