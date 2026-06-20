import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact__card">
          <div className="contact__content">
            <span className="section__label">Contact</span>
            <h2 className="section__title">Let's Connect</h2>
            <p className="contact__text">
              Interested in discussing supply chain optimization, procurement
              strategies, or collaboration opportunities? I'd love to hear from you.
            </p>

            <div className="contact__details">
              <a href={`mailto:${profile.email}`} className="contact__item">
                <span className="contact__label">Email</span>
                <span>{profile.email}</span>
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="contact__item">
                <span className="contact__label">Phone</span>
                <span>{profile.phone}</span>
              </a>
              <div className="contact__item">
                <span className="contact__label">Location</span>
                <span>{profile.location}</span>
              </div>
              <a
                href={profile.linkedin}
                className="contact__item"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact__label">LinkedIn</span>
                <span>bilalsupplychainspecialist</span>
              </a>
            </div>
          </div>

          <div className="contact__actions">
            <a href={`mailto:${profile.email}`} className="btn btn--primary btn--large">
              Send Email
            </a>
            <a
              href={profile.resume}
              className="btn btn--outline btn--large"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </a>
            <a
              href={profile.linkedin}
              className="btn btn--ghost btn--large"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
