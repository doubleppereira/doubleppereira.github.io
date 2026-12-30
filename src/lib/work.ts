export type Stack = 'dotnet' | 'both' | 'javascript';

type KeyMove = { key: string; index: number; count: number };

type ShelfView = {
  index: number;
  count: number;
  shelfWidth: number;
  openWidth: number;
  viewWidth: number;
  offset: number;
};

const TECH_PREFIX = /(?:^|\n)Tech stack:\s*/;

export const splitDescription = (description: string) => {
  const [summary, tech = ''] = description.split(TECH_PREFIX);
  return {
    summary,
    tech: tech
      .replace(/\.$/, '')
      .split(', ')
      .filter((name) => name !== ''),
  };
};

export const stackOf = ({ description }: Work): Stack => {
  const { tech } = splitDescription(description);
  if (!tech.includes('C#')) return 'javascript';
  return tech.some((name) => name.startsWith('React')) ? 'both' : 'dotnet';
};

export const shortYears = (years: string) => {
  const [start, end] = years.match(/\d{4}/g) ?? [years];
  if (years.endsWith('Present')) return `${start}–now`;
  return !end || end === start ? start : `${start}–${end.slice(2)}`;
};

export const companyCount = (work: Work[]) =>
  new Set(work.map(({ company }) => company)).size;

export const nextIndex = ({ key, index, count }: KeyMove) => {
  if (key === 'ArrowRight') return (index + 1) % count;
  if (key === 'ArrowLeft') return (index - 1 + count) % count;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return index;
};

export const scrollTarget = ({
  index,
  count,
  shelfWidth,
  openWidth,
  viewWidth,
  offset,
}: ShelfView) => {
  const step = (shelfWidth - openWidth) / (count - 1);
  return Math.max(0, offset + index * step + openWidth / 2 - viewWidth / 2);
};
