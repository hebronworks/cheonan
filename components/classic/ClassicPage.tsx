/*
  스타일 4 · 어른들을 위한 스타일 — 큰 글씨, 또렷한 명암, 명조 제목, 책상 위 명패.
  움직이는 효과를 쓰지 않는다. 문구·사진은 content/ 공용, 모양은 styles/classic.css
*/
import Image from "next/image";
import { ConsultForm } from "@/components/ui/ConsultForm";
import { Lines } from "@/components/ui/Lines";
import { attorneys, caseResults, closing, consultation, header, hero, practiceAreas, reasons } from "@/content/cheonan";
import type { Person } from "@/content/attorneys";
import { site } from "@/content/site";

const asset = (src: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;

/** 책상 위 명패 */
function Plaque({ person }: { person: Person }) {
  return (
    <div className="c-plaque">
      {person.role && <span>{person.role}</span>}
      <strong>{person.displayName}</strong>
    </div>
  );
}

function Consult({ id }: { id: string }) {
  return (
    <section id={id} className="c-section c-tint" aria-labelledby={`${id}-title`}>
      <p className="c-pre"><Lines lines={consultation.pre} /></p>
      <h2 id={`${id}-title`}><Lines lines={consultation.title} /></h2>
      <div className="c-form"><ConsultForm /></div>
    </section>
  );
}

export function ClassicPage() {
  return (
    <div className="classic app-column" id="top">
      <header className="c-header">
        <a className="c-logo" href="#top">{header.brandText}</a>
        {header.cta && <a className="c-header-cta" href={header.cta.href}>{header.cta.label}</a>}
      </header>
      <main>
        <section className="c-hero" aria-labelledby="hero-title">
          <h1 id="hero-title"><Lines lines={hero.title} /></h1>
          <p className="c-lead"><Lines lines={hero.lead} strongClass="font-bold" /></p>
          <a className="c-button" href={hero.cta.href}>{hero.cta.label}</a>
          <div className="c-hero-person">
            <div className="c-hero-photo">
              {hero.profile.bannerPhoto.src && (
                <Image src={asset(hero.profile.bannerPhoto.src)} alt={hero.profile.bannerPhoto.alt} width={1500} height={2005} sizes="(max-width: 500px) 100vw, 500px" priority />
              )}
            </div>
            <div className="c-hero-profile">
              <strong>{hero.profile.label}</strong>
              <ul>{hero.profile.careers.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="c-section" aria-labelledby="practice-title">
          <p className="c-pre"><Lines lines={practiceAreas.intro} /></p>
          <h2 id="practice-title">{practiceAreas.title}</h2>
          <ul className="c-areas">{practiceAreas.items.map((a) => <li key={a.id}>{a.label}</li>)}</ul>
          <p className="c-say"><Lines lines={practiceAreas.closing} /></p>
        </section>

        <Consult id="form" />

        <section className="c-section" aria-labelledby="cases-title">
          <p className="c-pre"><Lines lines={caseResults.pre} /></p>
          <h2 id="cases-title"><Lines lines={caseResults.title} /></h2>
          <ul className="c-cases">
            {caseResults.items.map((c) => (
              <li key={c.id}>
                <span>{c.title.map((t) => <span key={t}>{t}</span>)}{c.note && <small>{c.note}</small>}</span>
                <strong>{c.result}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="c-section c-tint c-people">
          {attorneys.list.map((p) => (
            <div key={p.id}>
              {p.affiliation && <h2 data-size={p.affiliationStyle}>{p.affiliation}</h2>}
              <div className="c-photo">
                {p.photo.src && <Image src={asset(p.photo.src)} alt={p.photo.alt} width={1200} height={1700} sizes="540px" style={p.photoCrop} />}
              </div>
              <Plaque person={p} />
              <ul className="c-careers">{p.careers.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          ))}
        </section>

        <section className="c-section" aria-labelledby="reasons-title">
          <h2 id="reasons-title"><Lines lines={reasons.title} /></h2>
          <ol className="c-reasons">
            {reasons.items.map((r) => (
              <li key={r.id}>
                <span aria-hidden="true">{Number(r.no)}</span>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <Consult id="form-bottom" />

        <section className="c-section">
          <p className="c-pre"><Lines lines={closing.together.pre} /></p>
          <h2><Lines lines={closing.together.title} /></h2>
        </section>

        <section className="c-closing"><p><Lines lines={closing.message} /></p></section>

        <footer className="c-footer">
          <strong>{site.firmName}</strong>
          <address>{site.businessInfo.map((l) => <span key={l}>{l}</span>)}</address>
          <strong>{site.contact.title}</strong>
          <p>{site.contact.hours}</p>
          <p>{site.contact.emailLabel} <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
          <p className="c-legal">
            <a href={site.links.privacy.href} target="_blank" rel="noopener noreferrer">{site.links.privacy.label}</a>
            {" | "}
            {site.links.disclaimer.href ? <a href={site.links.disclaimer.href}>{site.links.disclaimer.label}</a> : site.links.disclaimer.label}
            <br />{site.copyright}
          </p>
        </footer>
      </main>
    </div>
  );
}
