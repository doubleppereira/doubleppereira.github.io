import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { nextIndex, scrollTarget } from '../../lib/work';
import Box from './Box';
import JobPanel from './JobPanel';
import './shelf.css';

type ShelfProps = { work: Work[] };

const Shelf = ({ work }: ShelfProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const centre = (index: number) => {
    const shelf = listRef.current;
    const scroller = shelf?.parentElement;
    const cover = shelf?.querySelector<HTMLElement>('.box-cover');
    if (!shelf || !scroller?.scrollTo || !cover) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    scroller.scrollTo({
      left: scrollTarget({
        index,
        count: work.length,
        shelfWidth: shelf.offsetWidth,
        openWidth: cover.offsetWidth,
        viewWidth: scroller.clientWidth,
        offset: parseFloat(getComputedStyle(scroller).paddingLeft) || 0,
      }),
      behavior: reduced?.matches ? 'auto' : 'smooth',
    });
  };

  const select = (index: number) => {
    setActiveIndex(index);
    listRef.current
      ?.querySelector<HTMLElement>(`#box-${index}`)
      ?.focus({ preventScroll: true });
    centre(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = nextIndex({
      key: event.key,
      index: activeIndex,
      count: work.length,
    });
    if (index === activeIndex) return;
    event.preventDefault();
    select(index);
  };

  return (
    <section className="experience" id="experience" aria-labelledby="shelf-title">
      <div className="shelf-head">
        <h2 id="shelf-title">Where I've worked</h2>
        <ul className="shelf-legend">
          <li className="stack-javascript">JavaScript and TypeScript</li>
          <li className="stack-both">C# and React</li>
          <li className="stack-dotnet">C# and .NET</li>
        </ul>
      </div>
      <div className="shelf-scroll">
        <div
          className="shelf"
          role="tablist"
          aria-labelledby="shelf-title"
          ref={listRef}
          style={{ '--n': work.length } as CSSProperties}
        >
          {work.map((job, index) => (
            <Box
              key={`${job.company}-${job.years}`}
              work={job}
              index={index}
              activeIndex={activeIndex}
              onSelect={() => select(index)}
              onKeyDown={onKeyDown}
            />
          ))}
        </div>
      </div>
      <JobPanel work={work[activeIndex]} index={activeIndex} />
    </section>
  );
};

export default Shelf;
