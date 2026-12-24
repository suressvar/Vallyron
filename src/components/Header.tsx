"use client";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { menu, contact } from "@/content/navigation";
import servicesPhoto from "@/assets/navigation/services-color.webp";
import productsPhoto from "@/assets/navigation/products-color.webp";
import solutionsPhoto from "@/assets/navigation/solutions-color.webp";
import companyPhoto from "@/assets/navigation/company-color.webp";
import vrMark from "@/assets/navigation/vallyron-vr-mark.png";
import { Action } from "./Structure";
import s from "./Header.module.css";

type Disclosure = { label: string; hover: boolean };

const menuPhotos: Partial<Record<string, StaticImageData>> = {
  Services: servicesPhoto,
  Products: productsPhoto,
  Solutions: solutionsPhoto,
  Company: companyPhoto,
};

export function Header() {
  const path = usePathname();
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState<Disclosure | null>(null);
  const header = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const allyRef = useRef<HTMLSpanElement>(null);
  const endRef = useRef<HTMLSpanElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(null);
    setMobile(false);
  }
  useEffect(() => {
    const brand = brandRef.current;
    const ally = allyRef.current;
    const end = endRef.current;
    if (!brand || !ally || !end) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    // Scroll window: full wordmark until 100px, then V + r pull together into VR by 390px
    const START = 100;
    const RANGE = 290;
    let allyW = ally.scrollWidth;
    let endW = end.scrollWidth;
    let current = 0;
    let target = 0;
    let raf = 0;

    const measureWidths = () => {
      const prevAlly = ally.style.width;
      const prevEnd = end.style.width;
      ally.style.width = "auto";
      end.style.width = "auto";
      allyW = ally.scrollWidth;
      endW = end.scrollWidth;
      ally.style.width = prevAlly;
      end.style.width = prevEnd;
    };

    const paint = (m: number) => {
      // Phase 1 (0 -> 0.72): "ally" and "on Technologies" collapse so V and r glide together into "Vr"
      const p1 = Math.max(0, Math.min(1, m / 0.72));
      // Phase 2 (0.62 -> 1.0): "Vr" seamlessly cross-morphs into the sculpted VR monogram
      const p2 = Math.max(0, Math.min(1, (m - 0.62) / 0.38));
      const e1 = p1 * p1 * (3 - 2 * p1);
      const e2 = p2 * p2 * (3 - 2 * p2);

      if (e1 <= 0.001) {
        ally.style.width = "";
        end.style.width = "";
      } else {
        ally.style.width = `${Math.max(0, allyW * (1 - e1)).toFixed(2)}px`;
        end.style.width = `${Math.max(0, endW * (1 - e1)).toFixed(2)}px`;
      }

      brand.style.setProperty("--p1", e1.toFixed(4));
      brand.style.setProperty("--p2", e2.toFixed(4));
    };

    const tick = () => {
      raf = 0;
      if (reducedMotion.matches) {
        current = target >= 0.5 ? 1 : 0;
        paint(current);
        return;
      }
      const gap = target - current;
      if (Math.abs(gap) > 0.0008) {
        current += gap * 0.12;
        paint(current);
        raf = window.requestAnimationFrame(tick);
      } else {
        current = target;
        paint(current);
      }
    };

    const onScroll = () => {
      const raw = Math.max(0, Math.min(1, (window.scrollY - START) / RANGE));
      target = raw * raw * (3 - 2 * raw);
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const onResize = () => {
      measureWidths();
      paint(current);
    };

    measureWidths();
    document.fonts?.ready.then(() => {
      measureWidths();
      paint(current);
    });

    const initialRaw = Math.max(
      0,
      Math.min(1, (window.scrollY - START) / RANGE),
    );
    target = initialRaw * initialRaw * (3 - 2 * initialRaw);
    current = reducedMotion.matches ? (target >= 0.5 ? 1 : 0) : target;
    paint(current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    reducedMotion.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reducedMotion.removeEventListener("change", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);
  useEffect(() => {
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    function outsideEscape(event: KeyboardEvent) {
      if (event.key === "Escape") outside(event);
    }
    const media = matchMedia("(min-width: 64rem)");
    media.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", outsideEscape);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", outsideEscape);
      window.removeEventListener("popstate", close);
      media.removeEventListener("change", close);
    };
  }, []);

  function submenuHasFocus() {
    return !!header.current?.querySelector(`.${s.dropdown}:focus-within`);
  }

  function dismissHover() {
    if (!submenuHasFocus()) {
      setOpen((current) => (current?.hover ? null : current));
    }
  }

  return (
    <>
      <div
        className={s.backdrop}
        data-visible={!!open && !mobile}
        aria-hidden="true"
      />
      <header
        ref={header}
        className={s.header}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          if (open) {
            const trigger = header.current?.querySelector<HTMLButtonElement>(
              "nav button[aria-expanded=true]",
            );
            if (submenuHasFocus()) trigger?.focus();
            setOpen(null);
          } else if (mobile) {
            close();
            toggle.current?.focus();
          }
        }}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) close();
        }}
      >
        <Link
          ref={brandRef}
          href="/"
          className={s.brand}
          aria-label="Vallyron Technologies"
        >
          <span className={s.brandFull} aria-hidden="true">
            <span className={s.charV}>V</span>
            <span ref={allyRef} className={s.collapse}>
              ally
            </span>
            <span className={s.charR}>r</span>
            <span ref={endRef} className={s.collapse}>
              on Technologies
            </span>
          </span>
          <Image
            src={vrMark}
            alt=""
            priority
            unoptimized
            className={s.brandMark}
          />
        </Link>
        <div className={"wrap " + s.bar}>
          <span className={s.brandSpacer} aria-hidden="true">
            Vallyron Technologies
          </span>
          <button
            ref={toggle}
            className={s.toggle}
            aria-expanded={mobile}
            aria-controls="primary"
            onClick={() => {
              setMobile(!mobile);
              setOpen(null);
            }}
          >
            {mobile ? "Close" : "Menu"}
          </button>
          <nav
            id="primary"
            aria-label="Primary"
            className={s.nav}
            data-visible={mobile}
            onPointerLeave={dismissHover}
          >
            {menu.map(({ label, href, items }) => {
              const active = href
                ? path === href
                : !!items?.some(([, url]) => path === url.split("#")[0]);
              const shown = open?.label === label;
              const photo = menuPhotos[label];
              return items ? (
                <div
                  key={label}
                  className={s.group}
                  onPointerEnter={(e) => {
                    if (
                      e.pointerType !== "mouse" ||
                      !matchMedia("(min-width: 64rem) and (any-hover: hover)")
                        .matches ||
                      submenuHasFocus()
                    )
                      return;
                    setOpen((current) =>
                      current?.label === label
                        ? current
                        : { label, hover: true },
                    );
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget))
                      setOpen((current) =>
                        current?.label === label ? null : current,
                      );
                  }}
                >
                  <button
                    aria-expanded={shown}
                    aria-controls={label}
                    data-active={active}
                    onClick={() =>
                      setOpen((current) =>
                        current?.label === label && !current.hover
                          ? null
                          : { label, hover: false },
                      )
                    }
                  >
                    {label}
                  </button>
                  <div className={s.dropdown} id={label} hidden={!shown}>
                    <div className={s.panel}>
                      <div className={s.links}>
                        {href && (
                          <Link
                            aria-current={active ? "page" : undefined}
                            href={href}
                          >
                            All {label}
                          </Link>
                        )}
                        {items.map(([name, url]) => (
                          <Link
                            key={url}
                            href={url}
                            aria-current={path === url ? "page" : undefined}
                          >
                            {name}
                          </Link>
                        ))}
                      </div>
                      {shown && photo && (
                        <Image
                          src={photo}
                          alt=""
                          unoptimized
                          className={s.photo}
                        />
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={label}
                  href={href!}
                  data-active={active}
                  onPointerEnter={dismissHover}
                  aria-current={active ? "page" : undefined}
                >
                  {label}
                </Link>
              );
            })}
            <div className={s.project} onPointerEnter={dismissHover}>
              <Action variant="outline" href={contact} />
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
