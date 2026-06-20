import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg" />
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__greeting">Hello, I'm</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__title">{profile.title}</p>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">
              Get in Touch
            </a>
            <a
              href={profile.resume}
              className="btn btn--outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume
            </a>
          </div>
          <div className="hero__meta">
            <span>{profile.location}</span>
            <span className="hero__dot" />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>

        <div className="hero__image-wrapper">
          <div className="hero__image-ring" />
          <img
            src={profile.profileImage}
            alt={profile.name}
            className="hero__image"
          />
        </div>
      </div>
    </section>
  );
}
