"use client";

import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { styleSwitch as copy } from "@/content/cheonan";
import { markVisited } from "@/lib/visited";

type Style = "1" | "2" | "3" | "4" | "5";
const sections = () => [...document.querySelectorAll<HTMLElement>("main > section, main footer")];

/**
 * 시안 비교용. 넓은 화면에서는 500px 열 옆 버튼으로 바꾸고, 휴대폰에서는 주소 뒤에 ?style=2 처럼 붙여 본다.
 * 스타일을 정하면 이 컴포넌트를 지우고 app/cheonan/page.tsx 에서 고른 쪽만 남기면 된다.
 */
export function StyleSwitch({ pages }: { pages: Record<Style, ReactNode> }) {
  const [style, setStyle] = useState<Style>("1");
  const keep = useRef<{ index: number; ratio: number } | null>(null);

  useLayoutEffect(() => {
    const asked = new URLSearchParams(location.search).get("style");
    if (asked === "2" || asked === "3" || asked === "4" || asked === "5") setStyle(asked);
  }, []);

  useEffect(markVisited, []);

  // 바꾸기 전에 보던 섹션을 그대로 보여 준다
  useLayoutEffect(() => {
    if (!keep.current) return;
    const { index, ratio } = keep.current;
    keep.current = null;
    // 맨 위에서 바꿨으면 새 스타일도 맨 위부터 (배너가 헤더 밑으로 들어가지 않게)
    if (index === 0 && ratio === 0) return scrollTo({ top: 0, behavior: "instant" });
    const el = sections()[index];
    if (el) scrollTo({ top: scrollY + el.getBoundingClientRect().top - 64 + el.offsetHeight * ratio, behavior: "instant" });
  }, [style]);

  function choose(next: Style) {
    if (next === style) return;
    const all = sections();
    const index = Math.max(0, all.findLastIndex((el) => el.getBoundingClientRect().top <= 65));
    const { top, height } = all[index].getBoundingClientRect();
    keep.current = { index, ratio: scrollY < 80 ? 0 : Math.max(0, 64 - top) / height };
    const url = new URL(location.href);
    url.searchParams.set("style", next);
    history.replaceState(history.state, "", url);
    setStyle(next);
  }

  return (
    <>
      <div key={style}>{pages[style]}</div>
      <aside className="switch" aria-label={copy.title}>
        <p>{copy.title}</p>
        {copy.items.map((s) => (
          <button key={s.id} type="button" aria-pressed={style === s.id} onClick={() => choose(s.id)}>
            <span className={`switch-thumb switch-thumb-${s.id}`} aria-hidden="true"><i /><i /><i /></span>
            <span><strong>{s.name}</strong>{s.note}</span>
          </button>
        ))}
      </aside>
    </>
  );
}
