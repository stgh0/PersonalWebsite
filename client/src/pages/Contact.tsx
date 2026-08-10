// STYLE REMINDER: Contact is the closing frame — personal, spare, and slightly cinematic rather than a generic conversion section.
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import SiteNav from "@/components/SiteNav";
import SiteFooter, { SectionLabel } from "@/components/SiteFooter";

export default function Contact() {
  return <main className="route-page contact-route"><SiteNav /><section className="contact-hero"><img className="contact-artifact" src="/manus-storage/shivtej-mark_919e8a51.png" alt="" /><div className="contact-mark">SHIVTEJ<br /><span>/</span><br />GHORPADE</div><SectionLabel number="05" children="CONTACT / CLOSING FRAME" /><h1>IF THE IDEA IS<br /><em>STRANGE ENOUGH,</em><br />LET'S BUILD IT.</h1><div className="contact-links"><a href="https://mail.google.com/mail/?view=cm&fs=1&to=shivtejghorpade%40gmail.com&su=Portfolio%20collaboration" target="_blank" rel="noreferrer">EMAIL <ArrowUpRight size={16} /></a><a href="https://mail.google.com/mail/?view=cm&fs=1&to=shivtejghorpade%40gmail.com&su=Canva%20project%20invite&body=Hi%20Shivtej%2C%20I%27d%20like%20to%20invite%20you%20to%20my%20Canva%20project.%20Here%27s%20the%20project%20link%3A%20" target="_blank" rel="noreferrer">INVITE ME TO CANVA <ArrowUpRight size={16} /></a><a href="https://github.com/stgh0" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={16} /></a><a href="https://www.linkedin.com/in/shivtej-ghorpade-bb3900382/" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={16} /></a></div></section><section className="contact-postscript"><p>Made between systems and instinct.</p><Link href="/projects">RETURN TO THE WORK <ArrowUpRight size={14} /></Link></section><SiteFooter /></main>;
}
