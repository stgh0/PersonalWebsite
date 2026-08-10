// STYLE REMINDER: The cursor is a small vermilion instrument — precise, quiet, and only present where a pointer can use it.
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;
    document.documentElement.classList.add("has-custom-cursor");
    let x = -100, y = -100, tx = x, ty = y, raf = 0;
    const move = (event: PointerEvent) => { tx = event.clientX; ty = event.clientY; };
    const tick = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      if (cursor.current) cursor.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (dot.current) dot.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    const enter = (event: Event) => (event.currentTarget as HTMLElement).classList.add("cursor-target");
    const leave = (event: Event) => (event.currentTarget as HTMLElement).classList.remove("cursor-target");
    const bind = () => document.querySelectorAll("a, button, [role='button']").forEach((el) => { el.addEventListener("pointerenter", enter); el.addEventListener("pointerleave", leave); });
    window.addEventListener("pointermove", move, { passive: true }); bind(); raf = requestAnimationFrame(tick);
    const observer = new MutationObserver(bind); observer.observe(document.body, { childList: true, subtree: true });
    return () => { document.documentElement.classList.remove("has-custom-cursor"); window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); observer.disconnect(); };
  }, []);
  return <><div ref={cursor} className="custom-cursor" aria-hidden="true" /><div ref={dot} className="custom-cursor-dot" aria-hidden="true" /></>;
}
