import {
  companyCount,
  nextIndex,
  scrollTarget,
  shortYears,
  splitDescription,
  stackOf,
} from './work';

const work = (overrides: Partial<Work> = {}): Work => ({
  company: 'Acme',
  title: 'Developer',
  years: 'Jan 2015 – Feb 2016',
  description: 'Built things.\nTech stack: C#, ReactJS.',
  ...overrides,
});

describe('splitDescription', () => {
  it('separates the summary from the tech list', () => {
    expect(splitDescription('Built things.\nTech stack: C#, .Net 7.')).toEqual({
      summary: 'Built things.',
      tech: ['C#', '.Net 7'],
    });
  });

  it('has an empty summary when only the tech stack is given', () => {
    expect(splitDescription('Tech stack: C#, WebApi.')).toEqual({
      summary: '',
      tech: ['C#', 'WebApi'],
    });
  });

  it('has no tech when none is listed', () => {
    expect(splitDescription('Built things.')).toEqual({
      summary: 'Built things.',
      tech: [],
    });
  });
});

describe('stackOf', () => {
  it.each([
    ['Tech stack: C#, WPF.', 'dotnet'],
    ['Tech stack: C#, ReactJS.', 'both'],
    ['Tech stack: ReactJS, Typescript.', 'javascript'],
    ['Tech stack: Astro, TypeScript.', 'javascript'],
  ])('reads %s as %s', (description, expected) => {
    expect(stackOf(work({ description }))).toBe(expected);
  });
});

describe('shortYears', () => {
  it('shortens a range across years', () => {
    expect(shortYears('Sep 2009 – Mar 2011')).toBe('2009–11');
  });

  it('shows a single year once', () => {
    expect(shortYears('May 2026 – Jul 2026')).toBe('2026');
  });

  it('marks a current role as ongoing', () => {
    expect(shortYears('May 2026 – Present')).toBe('2026–now');
  });
});

describe('companyCount', () => {
  it('counts a company with several roles once', () => {
    expect(
      companyCount([
        work({ company: 'Lukso' }),
        work({ company: 'Lukso' }),
        work({ company: 'YLD' }),
      ])
    ).toBe(2);
  });
});

describe('nextIndex', () => {
  it.each([
    ['ArrowRight', 0, 1],
    ['ArrowRight', 2, 0],
    ['ArrowLeft', 1, 0],
    ['ArrowLeft', 0, 2],
    ['Home', 2, 0],
    ['End', 0, 2],
    ['a', 1, 1],
  ])('%s from %i goes to %i of 3', (key, index, expected) => {
    expect(nextIndex({ key, index, count: 3 })).toBe(expected);
  });
});

describe('scrollTarget', () => {
  const shelf = { count: 5, shelfWidth: 600, openWidth: 200, viewWidth: 300 };

  it('centres the open box in the visible part of the shelf', () => {
    expect(scrollTarget({ ...shelf, index: 2, offset: 20 })).toBe(170);
  });

  it('never scrolls past the start', () => {
    expect(scrollTarget({ ...shelf, index: 0, offset: 20 })).toBe(0);
  });
});
