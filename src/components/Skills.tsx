import { skills } from "../data/profile";

export default function Skills() {
  return (
    <section className="section section--alt" id="skills">
      <div className="container">
        <div className="section__header">
          <span className="section__label">Expertise</span>
          <h2 className="section__title">Skills & Competencies</h2>
        </div>

        <div className="skills__grid">
          {skills.map((skill) => (
            <div key={skill} className="skills__card">
              <span className="skills__icon" aria-hidden="true">
                ◆
              </span>
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
