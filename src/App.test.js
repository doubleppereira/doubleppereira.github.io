import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import resumeData from '../public/resumeData.json';

jest.mock('react-ga', () => ({ initialize: () => {}, pageview: () => {} }));
jest.mock('@calcom/embed-react', () => ({
  __esModule: true,
  default: () => null,
  getCalApi: () => Promise.resolve(() => {}),
}));

const renderSite = async () => {
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
  window.fetch = () =>
    Promise.resolve({ ok: true, json: () => Promise.resolve(resumeData) });
  const user = userEvent.setup();
  render(<App />);
  await screen.findByRole('heading', { level: 1, name: 'Pedro Pereira' });
  return { user };
};

const shelf = () => screen.getByRole('tablist', { name: "Where I've worked" });
const box = (name) => within(shelf()).getByRole('tab', { name });

it('shows an error when the resume data cannot be loaded', async () => {
  window.fetch = () => Promise.resolve({ ok: false, status: 500 });
  render(<App />);
  expect(await screen.findByText(/something went wrong/i)).toBeInTheDocument();
});

it('puts every job on the shelf with the newest one open', async () => {
  await renderSite();
  expect(within(shelf()).getAllByRole('tab')).toHaveLength(
    resumeData.resume.work.length
  );
  expect(box(/^Mixmax/)).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel')).toHaveTextContent(
    /Rebuilt the marketing website/
  );
});

it('lists the achievements of a job one by one', async () => {
  await renderSite();
  const achievements = screen.getByRole('list', { name: 'Achievements' });
  expect(
    within(achievements)
      .getAllByRole('listitem')
      .map((item) => item.textContent)
  ).toEqual([
    expect.stringMatching(/^Rebuilt the marketing website.*735 pages/),
    expect.stringMatching(/^Cut content delivery time by 60%/),
    expect.stringMatching(/^Built a new self-serve checkout/),
    expect.stringMatching(/^Redesigned user onboarding/),
    expect.stringMatching(/^Strengthened privacy and security/),
    expect.stringMatching(/^Delivered call reporting/),
  ]);
});

it('shows the full Mixmax tech stack', async () => {
  await renderSite();
  const panel = screen.getByRole('tabpanel');
  [
    'TypeScript',
    'React',
    'Node.js',
    'Astro',
    'AWS',
    'MongoDB',
    'Claude Code',
  ].forEach((name) =>
    expect(within(panel).getByText(name)).toBeInTheDocument()
  );
});

it('keeps a one-line job as a plain sentence', async () => {
  const { user } = await renderSite();
  await user.click(box(/^Rows/));
  expect(
    screen.queryByRole('list', { name: 'Achievements' })
  ).not.toBeInTheDocument();
});

it('opens a job when its box is clicked', async () => {
  const { user } = await renderSite();
  await user.click(box(/^Rows/));
  expect(box(/^Rows/)).toHaveAttribute('aria-selected', 'true');
  expect(box(/^Mixmax/)).toHaveAttribute('aria-selected', 'false');
  const panel = screen.getByRole('tabpanel');
  expect(panel).toHaveTextContent('Development of a web application.');
  expect(panel).toHaveTextContent('Sep 2019 – Mar 2021');
  expect(within(panel).getByText('Mobx')).toBeInTheDocument();
});

it('moves along the shelf with the arrow keys', async () => {
  const { user } = await renderSite();
  await user.click(box(/^Mixmax/));
  await user.keyboard('{ArrowRight}');
  expect(box(/^YLD/)).toHaveAttribute('aria-selected', 'true');
  expect(box(/^YLD/)).toHaveFocus();
  expect(box(/^Mixmax/)).toHaveAttribute('tabindex', '-1');
});

it('counts each company once', async () => {
  await renderSite();
  expect(screen.getByText('14')).toBeVisible();
});

it('links every project to its site', async () => {
  await renderSite();
  resumeData.portfolio.projects.forEach(({ title, url }) => {
    expect(
      screen.getByRole('link', { name: new RegExp(`^${title}`) })
    ).toHaveAttribute('href', url);
  });
});

it('opens and closes the menu on small screens', async () => {
  const { user } = await renderSite();
  const toggle = screen.getByRole('button', { name: 'Menu' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await user.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await user.click(screen.getByRole('link', { name: 'Skills' }));
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});
