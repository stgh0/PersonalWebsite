// STYLE REMINDER: Projects are exhibition pieces, not dashboard cards; summaries reveal on hover while full narratives live on detail routes.
import SiteNav from "@/components/SiteNav";
import SiteFooter, { SectionLabel } from "@/components/SiteFooter";
import ProjectShowcase from "@/components/ProjectShowcase";
import { projects } from "@/data/projects";

export default function Projects() {
  return <main className="route-page projects-route"><SiteNav /><section className="route-hero"><SectionLabel number="01" children="WORK / SELECTED INVESTIGATIONS" /><div className="route-heading"><h1>PROJECTS<br /><em>AS PIECES.</em></h1><p>Not finished answers. Investigations into trust, patterns, and the distance between a problem and its people.</p></div></section><section className="route-section projects-section"><ProjectShowcase projects={projects} /></section><SiteFooter /></main>;
}
