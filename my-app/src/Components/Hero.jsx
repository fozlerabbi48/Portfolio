function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="intro">Hi, I'm</p>

        <h1>MD FOZLE RABBI</h1>

        <h2>Full-Stack Developer</h2>

        <p className="description">
          I build modern, scalable and user-friendly web applications
          from frontend to backend.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            View Projects
          </a>

          <a href="#contact" className="btn secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src="/profile.jpg" alt="MD Fozle Rabbi" />
      </div>
    </section>
  );
}

export default Hero;