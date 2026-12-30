type AboutProps = {
  main: MainData;
  companies: number;
  projectCount: number;
};

const YEARS_EXPERIENCE = 14;

const About = ({ main, companies, projectCount }: AboutProps) => (
  <section className="about" id="about">
    <h2>
      Building things
      <br />
      that matter.
    </h2>
    <div>
      <p className="about-bio">{main.bio}</p>
      <div className="about-stats">
        <div>
          <div className="stat-num">{YEARS_EXPERIENCE}+</div>
          <div className="stat-label">Years experience</div>
        </div>
        <div>
          <div className="stat-num">{companies}</div>
          <div className="stat-label">Companies</div>
        </div>
        <div>
          <div className="stat-num">{projectCount}+</div>
          <div className="stat-label">Projects shipped</div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
