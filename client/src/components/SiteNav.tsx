// STYLE REMINDER: Navigation is an index inside an installation — quiet, fixed, technical, and always one click from every room.
import { useState } from "react";
import { Github } from "lucide-react";
import { Link, useLocation } from "wouter";

const links = [
  ["01", "WORK", "/projects"],
  ["02", "ABOUT", "/about"],
  ["03", "CONTACT", "/contact"],
] as const;

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  return <header className={`site-nav ${location !== "/" ? "route-nav" : ""}`}>
    <Link href="/" className="wordmark" onClick={() => setOpen(false)} aria-label="Shivtej Ghorpade home"><img src="/manus-storage/shivtej-mark_919e8a51.png" alt="" /><span>SHIVTEJ / GHORPADE</span></Link>
    <button className="menu-trigger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation"><span>{open ? "CLOSE" : "INDEX"}</span><i className={open ? "open" : ""} /></button>
    <nav className={`nav-index ${open ? "open" : ""}`} aria-label="Main navigation">
      {links.map(([number, label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}><span>{number}</span>{label}</Link>)}
      <a className="github-nav-link" href="https://github.com/stgh0" target="_blank" rel="noreferrer" aria-label="Open Shivtej Ghorpade on GitHub"><Github size={17} strokeWidth={1.6} aria-hidden="true" /><span className="sr-only">GitHub</span></a>
    </nav>
  </header>;
}
