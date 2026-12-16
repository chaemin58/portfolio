import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

function Cover({ project }: { project: Project }) {
  return <div className={"cover " + project.slug}>
    <div className="device">
      <Image {...project.cover} alt={project.cover.alt} quality={88}
        sizes="(max-width: 740px) 80vw, (max-width: 1380px) 39vw, 545px" />
    </div>
  </div>;
}

export function ProjectLink({ project }: { project: Project }) {
  return <article>
    <Link className="work" href={"/projects/" + project.slug}>
      <Cover project={project}/>
      <div className="work-info">
        <div className="work-title flex items-center justify-between">
          <h3 lang="en">{project.title}</h3><ArrowUpRight aria-hidden size={28}/>
        </div>
        <p className="summary">{project.summary}</p>
        <p className="meta">{project.period}<span>{project.role}</span><span>{project.status}</span></p>
        <p className="stack" lang="en">{project.stack.join("  /  ")}</p>
      </div>
      <ArrowUpRight className="list-arrow" aria-hidden size={26}/>
      <span className="sr-only">프로젝트 상세 보기</span>
    </Link>
  </article>;
}
