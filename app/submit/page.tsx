/*
  문의 완료 화면 (/submit) — 전환(문의 제출) 집계용 주소.
  상담 폼이 전송을 마치면 이 주소로 이동한다. 이름·연락처는 주소에 담지 않는다.
*/
import type { Metadata } from "next";
import { DoneBackLink } from "@/components/DoneBackLink";
import { Lines } from "@/components/ui/Lines";
import { closing, submitDone } from "@/content/cheonan";
import { site } from "@/content/site";

export const metadata: Metadata = { title: `${submitDone.title} | ${site.firmName}`, robots: { index: false, follow: false } };

export default function Page() {
  return (
    <div className="policy submit-done app-column">
      <main>
        <svg aria-hidden="true" width="64" height="64" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="32" fill="#27282b" /><path d="M20 33l8.5 8.5L45 25" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <h1><Lines lines={submitDone.message} /></h1>
        <div className="submit-closing"><p><Lines lines={closing.message} /></p><p>{closing.sign}</p></div>
        <DoneBackLink className="policy-button">{submitDone.back}</DoneBackLink>
      </main>
    </div>
  );
}
