// STYLE REMINDER: Project rows behave like discoverable exhibition objects; the summary is a quiet annotation, not a conventional card description.
import { useState } from "react";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { Link } from "wouter";
import type { Project } from "@/data/projects";

export default function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const current = projects[active];
  return <div className="project-stage route-project-stage">
    <div className="project-preview">
      <img key={current.slug} src={current.image} alt={`${current.title} project artwork`} />
      <span className="project-scan">SCAN / {current.year} / 04:17:32</span>
      <span className="preview-index">{current.id} / {String(projects.length).padStart(2, "0")}</span>
      <span className="preview-award">{current.award}</span>
      <div className="preview-summary"><span>SUMMARY /</span><p>{current.summary}</p><Link href={`/projects/${current.slug}`}>OPEN CASE STUDY <ArrowUpRight size={14} /></Link></div>
    </div>
    <div className="project-list">
      {projects.map((project, index) => <button key={project.slug} className={`project-row ${active === index ? "active" : ""}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
        <span className="project-number">{project.id}</span><span className="project-title">{project.title}</span><span className="project-year">{project.year}</span><MoveUpRight className="project-arrow" size={18} />
        <span className="project-detail">{project.type}<br /><small>{project.detail}</small></span>
        <span className="project-hover-summary">{project.summary}</span>
      </button>)}
    </div>
  </div>;
}
