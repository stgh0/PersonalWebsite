// STYLE REMINDER: Case studies read like annotated research objects — large image, sparse labels, and short paragraphs with no card chrome.
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useRoute } from "wouter";
import SiteNav from "@/components/SiteNav";
import SiteFooter, { SectionLabel } from "@/components/SiteFooter";
import { getProject } from "@/data/projects";

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:slug");
  const project = params?.slug ? getProject(params.slug) : undefined;
  if (!project) return <main className="route-page"><SiteNav /><section className="route-section not-found"><h1>NOT FOUND.</h1><Link href="/projects">BACK TO WORK <ArrowUpRight size={14} /></Link></section></main>;
  return <main className="route-page project-detail-route"><SiteNav /><section className="detail-hero"><Link className="back-link" href="/projects"><ArrowLeft size={14} /> ALL WORK</Link><SectionLabel number={project.id} children={project.type} /><div className="detail-heading"><h1>{project.title}</h1><span>{project.year}</span></div><div className="detail-image"><img src={project.image} alt={`${project.title} artwork`} /><span>{project.award}</span></div></section><section className="detail-body"><div className="detail-statement"><p>{project.detail}</p><div className="detail-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div><div className="detail-copy">{project.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section><SiteFooter /></main>;
}
