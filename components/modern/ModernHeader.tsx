"use client";

import { useEffect, useState } from "react";
import { header } from "@/content/cheonan";

/** 첫 화면에서는 사진 위에 투명하게 떠 있다가, 버튼이 가려질 때쯤 흰 배경으로 바뀐다. */
export function ModernHeader() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const title = document.querySelector(".t-hero .t-button");
    if (!title) return;
    const watch = new IntersectionObserver(
      ([e]) => setSolid(e.boundingClientRect.top < 72),
      { rootMargin: "-72px 0px 0px", threshold: 1 },
    );
    watch.observe(title);
    return () => watch.disconnect();
  }, []);
  return (
    <header className="t-header" data-solid={solid}>
      <a className="t-logo" href="#top">{header.brandText}</a>
      {header.cta && <a className="t-header-cta" href={header.cta.href}>{header.cta.label}</a>}
    </header>
  );
}
