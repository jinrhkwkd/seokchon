"use client";

import { useEffect, useRef } from "react";

/** 문이 열리고 실내 글이 나타날 때까지의 시간 (globals.css와 맞춤) */
const DOOR_MS = 2400;

/**
 * 고정된 화면 위에서 장면이 바뀌는 메인 스토리.
 * 자식 중 `.scene` 개수만큼 스크롤 정지점을 만들고, 현재 장면에 `.on`,
 * 지나간 장면에 `.past`를 붙인다. 전환 효과는 globals.css가 담당한다.
 * JS가 없거나 모션 줄이기면 장면이 위아래로 그대로 쌓인다.
 */
export function Story({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const scenes = Array.from(root.querySelectorAll<HTMLElement>(".scene"));
    const stops = Array.from(root.querySelectorAll<HTMLElement>(".story-stops > i"));
    const dots = Array.from(root.querySelectorAll<HTMLButtonElement>(".story-dots button"));
    const timers = new Set<number>();
    let current = -1;
    let frame = 0;

    const countUp = (scene: HTMLElement) => {
      scene.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min((now - start) / 1400, 1);
          el.textContent = Math.round(target * (1 - (1 - t) ** 3)).toLocaleString("ko-KR");
          if (t < 1) timers.add(requestAnimationFrame(step));
        };
        timers.add(requestAnimationFrame(step));
      });
    };

    // 휴대폰: 겹쳐 바꾸지 않고 장면이 위아래로 그대로 올라간다
    if (window.matchMedia("(max-width: 767px), (pointer: coarse)").matches) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const scene = entry.target as HTMLElement;
            const visible = entry.intersectionRatio >= 0.35;
            scene.querySelectorAll("video").forEach((video) => {
              if (entry.isIntersecting) void video.play().catch(() => {});
              else video.pause();
            });
            if (visible && !scene.classList.contains("seen")) {
              scene.classList.add("seen");
            }
          }
        },
        { threshold: [0, 0.35] },
      );
      // 첫 화면에서 밀면 화면은 붙잡아 둔 채 문부터 열고, 다 열린 뒤에 스크롤을 푼다
      const gate = root.querySelector<HTMLElement>(".gate-scene")!;
      let busyUntil = 0;
      let startY = 0;
      let swallow = false;
      const openDoor = () => {
        if (gate.classList.contains("open")) return;
        gate.classList.add("open");
        busyUntil = performance.now() + DOOR_MS;
      };
      const onTouchStart = (event: TouchEvent) => {
        startY = event.touches[0].clientY;
        swallow = performance.now() < busyUntil;
      };
      const onTouchMove = (event: TouchEvent) => {
        const closedAtTop = !gate.classList.contains("open") && window.scrollY < 10;
        if (closedAtTop && event.touches[0].clientY < startY) {
          swallow = true;
          openDoor();
        }
        if ((swallow || performance.now() < busyUntil) && event.cancelable) event.preventDefault();
      };
      let left = false;
      const onScrollDoor = () => {
        if (gate.getBoundingClientRect().bottom <= 1) left = true;
        if (window.scrollY < 10 && left) {
          // 한 번 지나갔다가 맨 위로 돌아오면 문을 다시 닫는다
          left = false;
          gate.classList.remove("open");
        } else if (window.scrollY > 40 && !left) {
          openDoor(); // 스크롤바·키보드로 내려간 경우
        }
      };
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("scroll", onScrollDoor, { passive: true });
      root.dataset.flow = "";
      onScrollDoor();
      document.documentElement.classList.add("story-snap");
      scenes.forEach((scene) => observer.observe(scene));
      return () => {
        observer.disconnect();
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("scroll", onScrollDoor);
        gate.classList.remove("open");
        timers.forEach(cancelAnimationFrame);
        document.documentElement.classList.remove("story-snap");
        delete root.dataset.flow;
      };
    }

    const show = (index: number) => {
      if (index === current) return;
      current = index;
      scenes.forEach((scene, i) => {
        scene.classList.toggle("on", i === index);
        scene.classList.toggle("past", i < index);
        scene.querySelectorAll("video").forEach((video) => {
          if (Math.abs(i - index) === 0) void video.play().catch(() => {});
          else video.pause();
        });
      });
      dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === index)));
      countUp(scenes[index]);
    };

    const update = () => {
      frame = 0;
      const step = stops[0].offsetHeight || window.innerHeight;
      const passed = -root.getBoundingClientRect().top;
      show(Math.min(Math.max(Math.round(passed / step), 0), scenes.length - 1));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    const onDot = (event: Event) => {
      const i = dots.indexOf(event.currentTarget as HTMLButtonElement);
      stops[i]?.scrollIntoView({ behavior: "smooth" });
    };

    // 마우스 휠: 한 번 굴리면 한 장면. 터치는 CSS 스크롤 스냅이 맡는다.
    let lockedUntil = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || !event.deltaY) return;
      const box = root.getBoundingClientRect();
      if (box.top > 1 || box.bottom < window.innerHeight - 1) return;
      const step = stops[0].offsetHeight;
      const at = -box.top / step;
      const next = event.deltaY > 0 ? Math.floor(at + 0.05) + 1 : Math.ceil(at - 0.05) - 1;
      const now = performance.now();
      const locked = now < lockedUntil;
      if (!locked && (next < 0 || next >= scenes.length)) return;
      event.preventDefault();
      if (locked) {
        // 트랙패드 관성이 이어지는 동안에는 다음 장면으로 넘기지 않는다
        lockedUntil = Math.max(lockedUntil, now + 180);
        return;
      }
      // 대문을 지날 때는 문이 다 열리고(닫히고) 나서 다음 휠을 받는다
      lockedUntil = now + (Math.min(next, Math.round(at)) === 0 ? DOOR_MS : 900);
      window.scrollTo({ top: window.scrollY + box.top + next * step, behavior: "smooth" });
    };

    root.dataset.live = "";
    document.documentElement.classList.add("story-snap");
    dots.forEach((dot) => dot.addEventListener("click", onDot));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", onWheel, { passive: false });
    update();

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(cancelAnimationFrame);
      dots.forEach((dot) => dot.removeEventListener("click", onDot));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", onWheel);
      document.documentElement.classList.remove("story-snap");
      delete root.dataset.live;
    };
  }, []);

  const count = Array.isArray(children) ? children.length : 1;

  return (
    <div ref={ref} className="story">
      <div className="story-stage">
        {children}
        <div className="story-dots">
          {Array.from({ length: count }, (_, i) => (
            <button key={i} type="button" aria-label={`${i + 1}번째 화면으로`} />
          ))}
        </div>
      </div>
      <div className="story-stops" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </div>
  );
}
