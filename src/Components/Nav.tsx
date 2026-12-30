import { useState } from 'react';
import { GithubIcon, LinkedInIcon } from './Icons';

type NavProps = { main: MainData };

const LINKS = [
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#booking', label: 'Book a call' },
];

const Nav = ({ main }: NavProps) => {
  const [open, setOpen] = useState(false);
  const linkedin = main.social.find((s) => s.name === 'linkedin')?.url;

  return (
    <nav className={`site-nav${open ? ' open' : ''}`} aria-label="Main">
      <a className="nav-logo" href="#home" aria-label="Back to top">
        PP
      </a>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen((value) => !value)}
      >
        Menu
      </button>
      <ul className="nav-links" id="nav-links">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav-icons">
        <a
          href={main.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GithubIcon />
        </a>
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
        )}
        <a href={main.resumedownload} target="_blank" rel="noopener noreferrer">
          CV
        </a>
      </div>
    </nav>
  );
};

export default Nav;
