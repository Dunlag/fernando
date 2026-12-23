import Rich from './Rich'
import { AGENCY, PROJECTS_COMMON, PROJECT_COPY, CONTACT, type ItemCopy, type Project } from '../data/index'
import { useLang, useT } from '../store'

function WorkCard({ p, copy }: { p: Project; copy: ItemCopy }) {
  const t = useT()
  return (
    <article className="work-card">
      {/* stretched link: covers the card so the repo chip can be its own link (no nested <a>) */}
      <a className="work-card__link" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={copy.title} />
      <div className="work-card__media">
        <span className="work-card__ref">REF {p.ref}</span>
        <div className={'work-card__shots work-card__shots--' + p.shots.length}>
          {p.shots.map((src, i) => (
            <div className="work-card__shot" key={i}>
              <img src={src} alt={copy.title + ' · screenshot ' + (i + 1)} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
        <div className="work-card__duo"></div>
        <div className="work-card__scrim">
          <p>{copy.desc}</p>
        </div>
      </div>
      <div className="work-card__cap">
        <h3 className="work-card__title">{copy.title}</h3>
        <span className="work-card__year">{p.year}</span>
      </div>
      <div className="work-card__tags">
        {p.tags.map((tag, i) => (
          <span className="work-card__chip" key={i}>
            {tag}
          </span>
        ))}
        {p.repo && (
          <a className="work-card__chip work-card__chip--repo" href={p.repo} target="_blank" rel="noopener noreferrer">
            {t.work.code} ↗
          </a>
        )}
      </div>
      {copy.note && <p className="work-card__note">{copy.note}</p>}
    </article>
  )
}

export default function Work() {
  const t = useT()
  const lang = useLang()
  const copy = PROJECT_COPY[lang]
  return (
    <section className="section-work" id="work">
      <div className="work-header">
        <div className="work-heading-display" aria-hidden="true" data-fit="24" data-fit-vh="0.88">
          {t.work.heading}
        </div>
        <p className="work-header__text">
          <Rich parts={t.work.lead} />
        </p>
      </div>
      <div className="work-grid-wrapper">
        <div className="work-grid reveal">
          {PROJECTS_COMMON.map((p) => (
            <WorkCard key={p.id} p={p} copy={copy[p.id]} />
          ))}
        </div>
        <div className="work-agency reveal">
          <h3 className="work-agency__title">{t.work.agency.heading}</h3>
          <p className="work-agency__note">{t.work.agency.note}</p>
          <ul className="work-agency__list">
            {AGENCY.map((a) => (
              <li key={a.name}>
                {a.url ? (
                  <a href={a.url} target="_blank" rel="noopener noreferrer">
                    <span className="work-agency__name">{a.name}</span>
                    <span className="work-agency__meta">{[a.year, ...a.tags].filter(Boolean).join(' · ')}</span>
                  </a>
                ) : (
                  <span className="work-agency__offline">
                    <span className="work-agency__name">{a.name}</span>
                    <span className="work-agency__meta">
                      {[a.year, ...a.tags, t.work.agency.offline].filter(Boolean).join(' · ')}
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="work-cta">
          <span className="work-cta__label">
            {t.work.ctaLabel} <span className="work-cta__count">({PROJECTS_COMMON.length})</span>
          </span>
          <a className="btn-secondary" href={CONTACT.github} target="_blank" rel="noopener noreferrer">
            GitHub →
          </a>
        </div>
      </div>
    </section>
  )
}
