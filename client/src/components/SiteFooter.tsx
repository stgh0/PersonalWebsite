// STYLE REMINDER: The footer is a cinematic closing frame: sparse, human, and linked back to the signal mark.
import { Link } from "wouter";

export default function SiteFooter() {
  return <footer className="route-footer"><div className="footer-brand"><img src="/manus-storage/shivtej-mark_919e8a51.png" alt="" /><span>SHIVTEJ / GHORPADE</span></div><div className="footer-links"><Link href="/">INDEX</Link><Link href="/projects">WORK</Link><Link href="/about">ABOUT</Link><Link href="/contact">CONTACT</Link></div><span>© {new Date().getFullYear()} / MADE BETWEEN SYSTEMS & INSTINCT</span></footer>;
}

export function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}
