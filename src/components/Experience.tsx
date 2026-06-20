import { experience } from "../data/profile";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section__header">
          <span className="section__label">Career</span>
          <h2 className="section__title">Work Experience</h2>
        </div>

        <div className="timeline">
          {experience.map((job) => (
            <article key={job.company} className="timeline__item">
              <div className="timeline__marker" />
              <div className="timeline__card">
                <div className="timeline__header">
                  <h3>{job.company}</h3>
                  <span className="timeline__duration">{job.duration}</span>
                </div>

                {job.roles.map((role) => (
                  <div key={`${job.company}-${role.title}`} className="timeline__role">
                    <div className="timeline__role-header">
                      <h4>{role.title}</h4>
                      <span className="timeline__period">{role.period}</span>
                    </div>
                    <p className="timeline__location">{role.location}</p>
                    <ul>
                      {role.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
