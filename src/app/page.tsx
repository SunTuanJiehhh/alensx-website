import Link from "next/link";
import { HERO, LOGIN_URL } from "@/content/site";

export default function Home() {
  return (
    <>
      <section className="hero-scene">
        <div className="hero-copy">
          <h1>
            {HERO.sloganLines.map((line, i) => (
              <span className="hero-line" key={i}>
                {line[0]}
                <span className="alexa" lang="en">
                  {line[1]}
                </span>
                {line[2]}
              </span>
            ))}
          </h1>
          <p className="hero-lead">{HERO.lead}</p>
          <div className="hero-actions">
            <a className="button primary" href={LOGIN_URL} target="_blank" rel="noopener noreferrer">
              {HERO.primary.label}
            </a>
            <Link className="button secondary" href={HERO.secondary.href}>
              {HERO.secondary.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="wrap">
          <div className="stats">
            {HERO.stats.map((s) => (
              <div className="stat" key={s.n}>
                <div className="n">{s.n}</div>
                <div className="k">{s.k}</div>
              </div>
            ))}
          </div>
          <p className="stats-note">{HERO.statsNote}</p>
        </div>
      </section>
    </>
  );
}
