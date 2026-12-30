/*
  스타일 2 · 새로운 스타일 — 짙은 파랑과 네이비. 섹션 순서와 문구는 스타일 1과 같다.
  스타일 3 · 같은 화면에 색만 마호가니·놋쇠색 (theme="old")
  문구·사진은 content/ 에서 바꾸면 두 스타일에 함께 반영된다. 모양은 styles/modern.css
*/
import Image from "next/image";
import { ConsultForm } from "@/components/ui/ConsultForm";
import { Lines, linesToText } from "@/components/ui/Lines";
import { Reveal } from "@/components/ui/Reveal";
import { attorneys, caseResults, closing, consultation, hero, practiceAreas, reasons } from "@/content/cheonan";
import type { Person } from "@/content/attorneys";
import { site } from "@/content/site";
import { ModernHeader } from "./ModernHeader";

const asset = (src: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;

/** 두 줄로 적은 결과를 한 줄로 */
const oneLine = (s: string) => s.replace(/\n\(/g, "(").replace(/\n/g, " ");

function Consult({ id }: { id: string }) {
  return (
    <section id={id} className="t-section t-grey" aria-labelledby={`${id}-title`}>
      <Reveal>
        <p className="t-eyebrow"><Lines lines={consultation.pre} /></p>
        <h2 id={`${id}-title`}><Lines lines={consultation.title} /></h2>
      </Reveal>
      <div className="t-form"><ConsultForm /></div>
    </section>
  );
}

function Profile({ person }: { person: Person }) {
  const [w, h] = (person.photo.ratio ?? "1 / 1").split("/").map(Number);
  return (
    <div className="t-person">
      {person.affiliation && <Reveal><h2 data-size={person.affiliationStyle}>{person.affiliation}</h2></Reveal>}
      <Reveal className="t-card">
        <div className="t-photo">
          {person.photo.src && <Image src={asset(person.photo.src)} alt={person.photo.alt} width={w} height={h} sizes="540px" style={person.photoCrop} />}
        </div>
        <div className="t-bio">
          {person.role && <p>{person.role}</p>}
          <h3>{person.name}</h3>
          <ul>{person.careers.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </Reveal>
    </div>
  );
}

export function ModernPage({ theme }: { theme?: "old" }) {
  // 앞 절반은 왼쪽으로, 뒤 절반은 오른쪽으로 흐른다
  const half = Math.ceil(caseResults.items.length / 2);
  const rows = [caseResults.items.slice(0, half), caseResults.items.slice(half)].filter((r) => r.length);
  return (
    <div className={`modern ${theme === "old" ? "modern-old" : ""} app-column`} id="top">
      <ModernHeader />
      <main>
        <section className="t-hero" aria-labelledby="hero-title">
          <h1 id="hero-title"><Lines lines={hero.title} /></h1>
          <p className="t-hero-lead"><Lines lines={hero.lead} strongClass="font-bold" /></p>
          <a className="t-button" href={hero.cta.href}>{hero.cta.label}</a>
          <div className="t-hero-person">
            {hero.profile.bannerPhoto.src && (
              <div className="t-hero-photo">
                <Image src={asset(hero.profile.bannerPhoto.src)} alt={hero.profile.bannerPhoto.alt} width={1500} height={2005} sizes="(max-width: 500px) 100vw, 500px" priority />
              </div>
            )}
            <div className="t-hero-profile">
              <strong>{hero.profile.label}</strong>
              <ul>{hero.profile.careers.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="t-section" aria-labelledby="practice-title">
          <Reveal>
            <p className="t-pre"><Lines lines={practiceAreas.intro} /></p>
            <h2 id="practice-title">{practiceAreas.title}</h2>
          </Reveal>
          <Reveal>
            <ul className="t-areas">{practiceAreas.items.map((a) => <li key={a.id}>{a.label}</li>)}</ul>
            <p className="t-say"><Lines lines={practiceAreas.closing} /></p>
          </Reveal>
        </section>

        <Consult id="form" />

        <section className="t-section t-dark t-cases" aria-labelledby="cases-title">
          <Reveal>
            <p className="t-eyebrow"><Lines lines={caseResults.pre} /></p>
            <h2 id="cases-title"><Lines lines={caseResults.title} /></h2>
          </Reveal>
          <div className="t-ticker" role="region" aria-label={linesToText(caseResults.title)} tabIndex={0}>
            {rows.map((cards, r) => {
              const fill = Math.max(1, Math.ceil(3 / cards.length)); // 카드가 적어도 화면을 채운다
              const group = Array.from({ length: fill }, () => cards).flat();
              return (
                <div key={r} className="t-ticker-row">
                  {[0, 1].map((copy) => (
                    <ul key={copy} aria-hidden={copy > 0 || undefined}
                      style={{ animationDuration: `${(group.length * 222) / caseResults.speed}s` }}>
                      {group.map((c, i) => (
                        <li key={i} aria-hidden={i >= cards.length || undefined}>
                          <span>{c.title.join(" ")}{c.note && <small>{c.note}</small>}</span>
                          <strong>{oneLine(c.result)}</strong>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              );
            })}
          </div>
        </section>

        <section className="t-section t-people">
          {attorneys.list.map((p) => <Profile key={p.id} person={p} />)}
        </section>

        <section className="t-section t-reasons" aria-labelledby="reasons-title">
          <Reveal><h2 id="reasons-title"><Lines lines={reasons.title} /></h2></Reveal>
          <ol>
            {reasons.items.map((r) => (
              <Reveal key={r.id} as="li">
                <span aria-hidden="true">{r.no}</span>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <Consult id="form-bottom" />

        <section className="t-section">
          <Reveal>
            <p className="t-pre"><Lines lines={closing.together.pre} /></p>
            <h2><Lines lines={closing.together.title} /></h2>
          </Reveal>
        </section>

        <section className="t-dark t-closing">
          <Reveal><p><Lines lines={closing.message} /></p></Reveal>
        </section>

        <footer className="t-footer">
          <strong>{site.logoText && `${site.logoText} `}{site.firmName}</strong>
          <address>{site.businessInfo.map((l) => <span key={l}>{l}</span>)}</address>
          <p>
            <a href={site.links.privacy.href} target="_blank" rel="noopener noreferrer">{site.links.privacy.label}</a>
            {" | "}
            {site.links.disclaimer.href ? <a href={site.links.disclaimer.href}>{site.links.disclaimer.label}</a> : site.links.disclaimer.label}
          </p>
          <p>{site.copyright}</p>
          <strong>{site.contact.title}</strong>
          <p>{site.contact.hours}</p>
          <p>{site.contact.emailLabel} <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
        </footer>
      </main>
    </div>
  );
}
