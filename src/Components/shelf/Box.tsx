import type { CSSProperties, KeyboardEvent } from 'react';
import { shortYears, stackOf } from '../../lib/work';
import BoxArt from './BoxArt';

type BoxProps = {
  work: Work;
  index: number;
  activeIndex: number;
  onSelect: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
};

const Box = ({ work, index, activeIndex, onSelect, onKeyDown }: BoxProps) => {
  const isOpen = index === activeIndex;
  const years = shortYears(work.years);
  const position = {
    '--i': index,
    '--shift': index > activeIndex ? 1 : 0,
  } as CSSProperties;

  return (
    <button
      type="button"
      role="tab"
      id={`box-${index}`}
      className={`box stack-${stackOf(work)} tone-${index % 3}`}
      style={position}
      aria-label={`${work.company}, ${work.title}, ${years}`}
      aria-selected={isOpen}
      aria-controls="job-panel"
      tabIndex={isOpen ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
    >
      <span className="box-face box-spine">
        <BoxArt name={work.art} />
        <span className="box-spine-name">{work.company}</span>
        <span className="box-spine-years">{years}</span>
      </span>
      <span className="box-face box-cover">
        <BoxArt name={work.art} />
        <span className="box-cover-name">{work.company}</span>
        <span className="box-cover-years">{years}</span>
      </span>
      <span className="box-face box-back" />
      <span className="box-face box-top" />
    </button>
  );
};

export default Box;
