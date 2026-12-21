"use client";

import { useEffect, useRef } from "react";

/**
 * 첫 화면. 스크롤 진행도를 --p(0~1)로 넘겨, 매장 입구로 다가가다가
 * 실내로 바뀌는 효과를 CSS에서 만든다. JS가 없거나 모션 줄이기면 --p=0.
 */
export function GateScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = el.offsetHeight - window.innerHeight;
      const p = Math.min(Math.max(-el.getBoundingClientRect().top / distance, 0), 1);
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    el.dataset.live = "";
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className="gate">
      {children}
    </section>
  );
}
