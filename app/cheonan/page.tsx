/*
  /cheonan 페이지 조립 파일
  ─────────────────────────────────────────────
  아래 SECTIONS 배열의 순서 = 화면에 나오는 순서.
  • 순서 바꾸기: 줄을 통째로 위아래로 옮긴다.
  • 숨기기: visible 을 false 로 바꾼다. (지우지 말 것 — 다시 켜기 쉽게)
  • 문구·이미지는 content/cheonan.ts, 변호사는 content/attorneys.ts, 공통 정보는 content/site.ts
  상단 바(01)는 화면에 고정되는 요소라 배열 밖에 있다.
*/
import type { Metadata } from "next";
import { site } from "@/content/site";
import { MobileShell } from "@/components/layout/MobileShell";
import { FloatingCta } from "@/components/layout/FloatingCta";
import { Header } from "@/components/sections/cheonan/01-Header";
import { Hero } from "@/components/sections/cheonan/02-Hero";
import { PracticeAreas } from "@/components/sections/cheonan/03-PracticeAreas";
import { ConsultationTop } from "@/components/sections/cheonan/04-ConsultationTop";
import { CaseResults } from "@/components/sections/cheonan/05-CaseResults";
import { Attorneys } from "@/components/sections/cheonan/06-Attorneys";
import { Reasons } from "@/components/sections/cheonan/07-Reasons";
import { ConsultationBottom } from "@/components/sections/cheonan/08-ConsultationBottom";
import { Closing } from "@/components/sections/cheonan/09-Closing";
import { Footer } from "@/components/sections/cheonan/10-Footer";
import { ModernPage } from "@/components/modern/ModernPage";
import { ClassicPage } from "@/components/classic/ClassicPage";
import { MAIN_STYLE, isStyle } from "@/lib/style";
import { StyleSwitch } from "@/components/modern/StyleSwitch";

export const metadata: Metadata = {
  title: site.defaultTitle,
  description: site.defaultDescription,
  // 비교 기간에는 스타일별 주소가 여러 개라 대표 주소를 두지 않는다 (검색 노출도 꺼져 있음)
  ...(process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" ? {} : { alternates: { canonical: "/cheonan" } }),
};

// 표시 순서는 원본 모바일 화면 기준
const SECTIONS = [
  { key: "hero",                Component: Hero,               visible: true }, // 02 첫 화면
  { key: "practice-areas",      Component: PracticeAreas,      visible: true }, // 03 형사 분야
  { key: "consultation-top",    Component: ConsultationTop,    visible: true }, // 04 상단 상담 폼 (#form)
  { key: "case-results",        Component: CaseResults,        visible: true }, // 05 사례 (흐르는 카드)
  { key: "attorneys",           Component: Attorneys,          visible: true }, // 06 전문가들
  { key: "reasons",             Component: Reasons,            visible: true }, // 07 선택 이유
  { key: "consultation-bottom", Component: ConsultationBottom, visible: true }, // 08 하단 상담 폼 (#form-bottom)
  { key: "closing",             Component: Closing,            visible: true }, // 09 마무리 문구 + 구분선
  { key: "footer",              Component: Footer,             visible: true }, // 10 푸터
];

/** 화면 아래 고정 '문의 남기기' 버튼. 원본에는 없어서 꺼 둠 — 켜려면 true */
const SHOW_FLOATING_CTA = false;

/** 스타일 1 · 기존 페이지 */
function OriginalPage() {
  return (
    <>
      <Header />
      <MobileShell bottomSpace={SHOW_FLOATING_CTA}>
        {SECTIONS.filter((s) => s.visible).map(({ key, Component }) => (
          <Component key={key} />
        ))}
      </MobileShell>
      {SHOW_FLOATING_CTA && <FloatingCta />}
    </>
  );
}

/** 다섯 스타일을 비교하는 동안만 StyleSwitch 를 쓴다. 정해지면 고른 쪽만 남긴다 */
export default async function CheonanPage({ params }: { params?: Promise<{ style?: string }> }) {
  const style = (await params)?.style;
  return <StyleSwitch initial={isStyle(style) ? style : MAIN_STYLE} pages={{ "1": <OriginalPage />, "2": <ModernPage />, "3": <ModernPage theme="old" />, "4": <ClassicPage />, "5": <ClassicPage intro="plaque" /> }} />;
}
