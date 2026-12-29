/*
  스타일 2 · 새로운 스타일 — 짙은 파랑과 네이비. 섹션 순서와 문구는 스타일 1과 같다.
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
          {person.photo.src && <Image src={asset(person.photo.src)} alt={person.photo.alt} width={w} height={h} sizes="420px" />}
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

export function ModernPage() {
  const repeat = Math.max(1, Math.ceil(4 / caseResults.items.length));
  const cards = Array.from({ length: repeat }, () => caseResults.items).flat();
  return (
    <div className="modern app-column" id="top">
      <ModernHeader />
      <main>
        <section className="t-hero" aria-labelledby="hero-title">
          {hero.profile.deskPhoto.src && (
            <div className="t-hero-photo">
              <Image src={asset(hero.profile.deskPhoto.src)} alt={hero.profile.deskPhoto.alt} width={1455} height={2577} sizes="(max-width: 500px) 170vw, 850px" priority />
            </div>
          )}
          <h1 id="hero-title"><Lines lines={hero.title} /></h1>
          <p className="t-hero-lead"><Lines lines={hero.lead} strongClass="font-bold" /></p>
          <a className="t-button" href={hero.cta.href}>{hero.cta.label}</a>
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
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined}
                style={{ animationDuration: `${(cards.length * 212) / caseResults.speed}s` }}>
                {cards.map((c, i) => (
                  <li key={i} aria-hidden={i >= caseResults.items.length || undefined}>
                    <span>{c.title.join(" ")}{c.note && <small>{c.note}</small>}</span>
                    <strong>{c.result}</strong>
                  </li>
                ))}
              </ul>
            ))}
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
