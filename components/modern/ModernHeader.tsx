"use client";

import { useEffect, useState } from "react";
import { header } from "@/content/cheonan";

/**
 * 맨 위에서는 사진 위에 투명하게 떠 있다가, 조금이라도 내리면 어두운 바탕을 깔아 제목과 겹쳐 보이지 않게 하고,
 * 첫 화면 버튼까지 지나가면 흰 바탕으로 바뀐다.
 */
export function ModernHeader() {
  const [titleUp, setTitleUp] = useState(false);
  const [buttonUp, setButtonUp] = useState(false);
  useEffect(() => {
    const stops: [string, number, (up: boolean) => void][] = [
      [".t-hero h1", 84, setTitleUp],
      [".t-hero .t-button", 72, setButtonUp],
    ];
    const watches = stops.map(([target, line, set]) => {
      const watch = new IntersectionObserver(
        ([e]) => set(e.boundingClientRect.top < line),
        { rootMargin: `-${line}px 0px 0px`, threshold: 1 },
      );
      const el = document.querySelector(target);
      if (el) watch.observe(el);
      return watch;
    });
    return () => watches.forEach((w) => w.disconnect());
  }, []);
  const solid = buttonUp ? "true" : titleUp ? "dark" : "false";
  return (
    <header className="t-header" data-solid={solid}>
      <a className="t-logo" href="#top">{header.brandText}</a>
      {header.cta && <a className="t-header-cta" href={header.cta.href}>{header.cta.label}</a>}
    </header>
  );
}
