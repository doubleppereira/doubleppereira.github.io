type HeroProps = { main: MainData };

const Hero = ({ main }: HeroProps) => (
  <section className="hero" id="home">
    <h1 className="hero-name">{main.name}</h1>
    <div className="hero-intro">
      <p className="hero-tagline">{main.description}</p>
      <p className="hero-available">Available for new projects</p>
    </div>
    <div className="hero-actions">
      <a href="#booking" className="btn btn-primary">
        Book a call
      </a>
      <a href="#projects" className="btn">
        See my work
      </a>
      <a
        href={main.resumedownload}
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        Download CV
      </a>
    </div>
    <img
      className="hero-photo"
      src={`images/${main.image}`}
      alt={main.name}
      width={720}
      height={720}
    />
  </section>
);

export default Hero;
