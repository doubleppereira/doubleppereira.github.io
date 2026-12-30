import { splitDescription } from '../../lib/work';
import './job-panel.css';

type JobPanelProps = { work: Work; index: number };

const Summary = ({ text }: { text: string }) => {
  const achievements = text.split('\n');
  if (achievements.length === 1) return <p className="job-summary">{text}</p>;

  return (
    <ul className="job-achievements" aria-label="Achievements">
      {achievements.map((achievement) => (
        <li key={achievement}>{achievement}</li>
      ))}
    </ul>
  );
};

const JobPanel = ({ work, index }: JobPanelProps) => {
  const { summary, tech } = splitDescription(work.description);

  return (
    <div
      className="job"
      id="job-panel"
      role="tabpanel"
      aria-labelledby={`box-${index}`}
      tabIndex={0}
    >
      <div className="job-inner" key={index}>
        <div>
          <h3>{work.title}</h3>
          <p className="job-meta">
            {work.company}, {work.years}
          </p>
        </div>
        <Summary text={summary} />
        <ul className="job-tech">
          {tech.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default JobPanel;
