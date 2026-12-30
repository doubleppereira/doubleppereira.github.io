type SkillsProps = { skills: SkillGroup[] };

const Skills = ({ skills }: SkillsProps) => (
  <section className="skills" id="skills">
    <h2>My toolkit</h2>
    <dl className="skills-list">
      {skills.map(({ category, items }) => (
        <div key={category} className="skill-row">
          <dt>{category}</dt>
          {items.map((item) => (
            <dd key={item}>{item}</dd>
          ))}
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
