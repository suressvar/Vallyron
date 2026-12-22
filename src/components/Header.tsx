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
  const toggle = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(null);
    setMobile(false);
  }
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
        <div className={"wrap " + s.bar}>
          <Link href="/" className={s.brand}>
            Vallyron Technologies
          </Link>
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
