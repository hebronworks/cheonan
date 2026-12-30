import Link from "next/link";
import type { Block } from "@/content/policies";
import { site } from "@/content/site";

/** 개인정보 처리방침·면책약관 공용 화면. 새 창으로 열리므로 로고를 누르면 첫 화면으로 간다. */
export function PolicyPage({ title, blocks }: { title: string; blocks: Block[] }) {
  return (
    <div className="policy app-column">
      <header><Link href="/">{site.firmName}</Link></header>
      <main>
        <h1>{title}</h1>
        {blocks.map((b, i) => (
          <section key={i}>
            {b.h && <h2>{b.h}</h2>}
            {b.p?.map((t) => <p key={t}>{t}</p>)}
            {b.list && <ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            {b.note && <p>{b.note}</p>}
          </section>
        ))}
      </main>
    </div>
  );
}
