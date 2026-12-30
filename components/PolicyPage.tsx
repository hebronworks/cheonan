import type { Block } from "@/content/policies";
import { policyNav } from "@/content/policies";
import { BackLink } from "./BackLink";

/** 개인정보 처리방침·면책약관 공용 화면. 위 화살표와 맨 아래 버튼으로 보던 자리로 돌아간다. */
export function PolicyPage({ title, blocks }: { title: string; blocks: Block[] }) {
  return (
    <div className="policy app-column">
      <header>
        <BackLink className="policy-back" aria-label={policyNav.back}>
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        </BackLink>
        <h1>{title}</h1>
      </header>
      <main>
        {blocks.map((b, i) => (
          <section key={i}>
            {b.h && <h2>{b.h}</h2>}
            {b.p?.map((t) => <p key={t}>{t}</p>)}
            {b.list && <ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            {b.note && <p>{b.note}</p>}
          </section>
        ))}
        <BackLink className="policy-button">{policyNav.backLong}</BackLink>
      </main>
    </div>
  );
}
