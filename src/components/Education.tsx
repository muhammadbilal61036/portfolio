import { education } from "../data/profile";

export default function Education() {
  return (
    <section className="section section--alt" id="education">
      <div className="container">
        <div className="section__header">
          <span className="section__label">Academics</span>
          <h2 className="section__title">Education</h2>
        </div>

        <div className="education__grid">
          {education.map((item) => (
            <article key={`${item.institution}-${item.degree}`} className="education__card">
              <h3>{item.degree}</h3>
              {item.field && <p className="education__field">{item.field}</p>}
              <p className="education__institution">{item.institution}</p>
              {item.period && <span className="education__period">{item.period}</span>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
