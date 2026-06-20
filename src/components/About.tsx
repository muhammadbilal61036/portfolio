import { expertise, profile } from "../data/profile";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section__header">
          <span className="section__label">About Me</span>
          <h2 className="section__title">Professional Overview</h2>
        </div>

        <div className="about__grid">
          <div className="about__text">
            <p className="about__summary">{profile.summary}</p>
            <p className="about__subtext">
              I support day-to-day supply chain and procurement functions, ensuring
              timely material availability, cost control, and operational efficiency
              across industrial and manufacturing environments.
            </p>
          </div>

          <div className="about__expertise">
            <h3>Procurement & Supply Chain Coverage</h3>
            <ul>
              {expertise.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
