import { useT } from '../store'

/** Work experience and learning, kept in two separate columns. */
export default function Path() {
  const { path } = useT()
  return (
    <section className="section-path" id="path" aria-labelledby="path-heading">
      <span className="eyebrow">{path.eyebrow}</span>
      <h2 className="path__heading" id="path-heading">
        {path.heading}
      </h2>
      <div className="path__cols">
        <div className="path__col">
          <h3 className="path__label">{path.work.label}</h3>
          <ul className="path__list">
            {path.work.items.map((w) => (
              <li className="path__item" key={w.role + w.place}>
                <span className="path__when">{w.when}</span>
                <strong className="path__title">{w.role}</strong>
                <span className="path__place">{w.place}</span>
                <p className="path__desc">{w.desc}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="path__col">
          <h3 className="path__label">{path.learning.label}</h3>
          <ul className="path__list">
            {path.learning.items.map((l) => (
              <li className="path__item" key={l.title}>
                <span className="path__when">{l.when}</span>
                <strong className="path__title">{l.title}</strong>
                <span className="path__place">{l.place}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
