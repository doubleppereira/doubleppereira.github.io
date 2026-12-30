type ProjectsProps = { projects: Project[] };

const Projects = ({ projects }: ProjectsProps) => (
  <section className="projects" id="projects">
    <h2>Selected work</h2>
    <ul className="project-stack">
      {projects.map(({ title, category, url }) => (
        <li key={url}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            <span className="project-title">{title}</span>
            <span className="project-cat">{category}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 18L18 6M8 6h10v10" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default Projects;
