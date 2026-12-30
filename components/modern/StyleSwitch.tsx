"use client";

import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PhotoContext, type PhotoId } from "@/components/ui/HeroPhoto";
import { photoSwitch, styleSwitch as copy } from "@/content/cheonan";
import { markVisited } from "@/lib/visited";

type Style = "1" | "2" | "3" | "4" | "5";
const sections = () => [...document.querySelectorAll<HTMLElement>("main > section, main footer")];

/**
 * 시안 비교용. 넓은 화면에서는 500px 열 옆 버튼으로 바꾸고, 휴대폰에서는 주소 뒤에 ?style=2&photo=3 처럼 붙여 본다.
 * 스타일을 정하면 이 컴포넌트를 지우고 app/cheonan/page.tsx 에서 고른 쪽만 남기면 된다.
 */
export function StyleSwitch({ pages }: { pages: Record<Style, ReactNode> }) {
  const [style, setStyle] = useState<Style>("1");
  const [photo, setPhoto] = useState<PhotoId>("1");
  const keep = useRef<{ index: number; ratio: number } | null>(null);

  useLayoutEffect(() => {
    const query = new URLSearchParams(location.search);
    const asked = query.get("style");
    const askedPhoto = query.get("photo");
    if (askedPhoto === "2" || askedPhoto === "3") setPhoto(askedPhoto);
    if (asked === "2" || asked === "3" || asked === "4" || asked === "5") setStyle(asked);
  }, []);

  useEffect(markVisited, []);

  // 바꾸기 전에 보던 섹션을 그대로 보여 준다
  useLayoutEffect(() => {
    if (!keep.current) return;
    const { index, ratio } = keep.current;
    keep.current = null;
    // 맨 위에서 바꿨으면 새 스타일도 맨 위부터 (배너가 헤더 밑으로 들어가지 않게)
    if (index === 0 && ratio === 0) {
      // 최신 크롬의 scrollTo 는 Promise 를 돌려주므로 return 하면 안 된다 (React 가 정리 함수로 착각해 오류가 남)
      scrollTo({ top: 0, behavior: "instant" });
      return;
    }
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

  function choosePhoto(next: PhotoId) {
    const url = new URL(location.href);
    url.searchParams.set("photo", next);
    history.replaceState(history.state, "", url);
    setPhoto(next);
    scrollTo({ top: 0, behavior: "instant" }); // 첫 화면 사진이 보이도록
  }

  return (
    <PhotoContext value={photo}>
      <div key={style} data-photo={photo}>{pages[style]}</div>
      <aside className="switch" aria-label={copy.title}>
        <p>{copy.title}</p>
        {copy.items.map((s) => (
          <button key={s.id} type="button" aria-pressed={style === s.id} onClick={() => choose(s.id)}>
            <span className={`switch-thumb switch-thumb-${s.id}`} aria-hidden="true"><i /><i /><i /></span>
            <span><strong>{s.name}</strong>{s.note}</span>
          </button>
        ))}
        <p id="photo-switch">{photoSwitch.title}</p>
        <div className="switch-photos" role="group" aria-labelledby="photo-switch">
          {photoSwitch.items.map((p) => (
            <button key={p.id} type="button" aria-label={p.label} aria-pressed={photo === p.id} onClick={() => choosePhoto(p.id)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${(style === "1" && p.thumbStyle1) || p.thumb}`} alt="" width={144} height={180} loading="lazy" />
              {p.name}
            </button>
          ))}
        </div>
      </aside>
    </PhotoContext>
  );
}
