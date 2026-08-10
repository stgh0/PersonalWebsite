// STYLE REMINDER: The landing route is intentionally minimal — a threshold into the work, not a condensed portfolio.
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import SiteNav from "@/components/SiteNav";

export default function Home() {
  return <main className="route-page landing-route">
    <SiteNav />
    <div className="landing-signal" aria-hidden="true" />
    <div className="landing-meta"><span>CS / AI & ML</span><span>PUNE, INDIA</span></div>
    <section className="landing-hero"><p className="eyebrow">A COMPUTER SCIENTIST WITH AN EYE FOR THE INVISIBLE</p><h1><span>SHIVTEJ</span><span>GHORPADE</span></h1><p className="landing-pitch">Building systems.<br /><em>Designing how they feel.</em></p></section>
    <div className="landing-nav"><span className="scroll-note"><ArrowDown size={14} /> ENTER THE INDEX</span><nav><Link href="/projects">WORK <ArrowUpRight size={14} /></Link><Link href="/about">ABOUT <ArrowUpRight size={14} /></Link><Link href="/contact">CONTACT <ArrowUpRight size={14} /></Link></nav></div>
  </main>;
}
