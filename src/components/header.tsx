"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/projects";

const sections = ["home", "projects", "about", "contact"];

function Navigation({ home, close }: { home: boolean; close: () => void }) {
  const [active, setActive] = useState(home ? "home" : "projects");

  useEffect(() => {
    if (!home) return;
    const elements = sections.map(id => document.getElementById(id));
    let frame = 0;
    function measure() {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
      const current = elements.filter(el => el && el.getBoundingClientRect().top < window.innerHeight * 0.35).at(-1);
      setActive(atEnd ? "contact" : current?.id ?? "home");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [home]);

  return <nav id="navigation" aria-label="주 메뉴">
    {sections.map(id => <Link key={id} href={"/#" + id} onClick={close}
      aria-current={active === id ? "location" : undefined}>{id[0].toUpperCase() + id.slice(1)}</Link>)}
  </nav>;
}

function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
}

function HeaderBar({ home }: { home: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const close = () => setExpanded(false);

  useEffect(() => {
    if (!expanded) return;
    function outside(event: Event) {
      if (!bar.current?.contains(event.target as Node)) setExpanded(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setExpanded(false);
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [expanded]);

  return <header ref={bar} data-expanded={expanded}>
    <div className="wrap bar flex items-center justify-between">
      <Link className="wordmark inline-flex items-center" href="/#home" onClick={close} aria-label="Chaemin 홈">
        <svg width="32" height="32" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M20 1v38M1 20h38M6.56 6.56l26.88 26.88M6.56 33.44 33.44 6.56" stroke="currentColor" strokeWidth="7.3"/>
        </svg>Chaemin
      </Link>
      <div className="tools flex items-center">
        <a className="tool" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub (새 창)"><Github size={21}/></a>
        <span className="rule" />
        <button type="button" className="tool theme" onClick={toggleTheme}>
          <span className="in-light"><Moon size={21}/><span className="sr-only">다크 모드로 전환</span></span>
          <span className="in-dark"><Sun size={21}/><span className="sr-only">라이트 모드로 전환</span></span>
        </button>
        <button ref={button} type="button" className="tool hamburger" aria-controls="navigation"
          aria-expanded={expanded} aria-label={expanded ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setExpanded(!expanded)}>{expanded ? <X/> : <Menu/>}</button>
      </div>
      <Navigation home={home} close={close} />
    </div>
  </header>;
}

export function Header() {
  const path = usePathname();
  return <HeaderBar key={path} home={path === "/"}/>;
}
