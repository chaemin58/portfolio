import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { Footer } from "@/components/footer";
import "./detail.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function findProject({ params }: Props) {
  const { slug } = await params;
  return projects.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const project = await findProject(props);
  return {
    title: project.title, description: project.summary,
    openGraph: {
      title: project.title + " — Chaemin", description: project.summary,
      type: "article", locale: "ko_KR",
      images: [{ url: project.cover.src, alt: project.cover.alt }],
    },
  };
}

function Destinations({ project }: { project: Project }) {
  return <div className="actions flex items-center" lang="en">
    <a href={project.demo} className="pill" target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={18}/></a>
    <a href={project.repo} className="text-link" target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={17}/></a>
  </div>;
}

function Chapter({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="chapter split" data-reveal>
    <h2 lang="en">{title}</h2>
    <div className="prose">{children}</div>
  </section>;
}

export default async function Detail(props: Props) {
  const project = await findProject(props);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const { title, summary, period, role, status, stack, decision, challenge } = project;

  return <>
    <main className="wrap detail" id="main" tabIndex={-1}>
      <Link href="/#projects" className="text-link" lang="en"><ArrowLeft size={17}/> Selected Projects</Link>
      <div className="detail-title flex justify-between">
        <div><h1 lang="en">{title}<span>.</span></h1><p>{summary}</p></div>
        <Destinations project={project}/>
      </div>
      <dl className="specs">
        {[["Period", period], ["Role", role], ["Stack", stack.join(", ")], ["Status", status]].map(([term, value]) =>
          <div key={term}><dt lang="en">{term}</dt><dd>{value}</dd></div>
        )}
      </dl>
      <figure>
        <Image {...project.cover} alt={project.cover.alt} preload quality={88} sizes="(max-width: 1360px) 90vw, 1200px" />
        <figcaption>{project.slug === "taskify" ? "Taskify 서비스 소개에 사용된 칸반 보드 화면" : "DayHOP 메인 화면 · 체험 검색과 인기 체험"}</figcaption>
      </figure>
      <Chapter title="Overview"><p>{project.overview}</p></Chapter>
      <Chapter title="My Contribution">
        {project.contributions.map(([subtitle, body]) => <div key={subtitle}><h3>{subtitle}</h3><p>{body}</p></div>)}
      </Chapter>
      <Chapter title="Technical Decisions"><h3>{decision[0]}</h3><p>{decision[1]}</p></Chapter>
      <Chapter title="Challenges & Solutions">
        <h3>{challenge.title}</h3>
        <dl className="steps">
          {challenge.steps.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <a className="text-link" href={project.commit} target="_blank" rel="noreferrer">GitHub에서 변경 코드 보기 <ArrowUpRight size={16}/></a>
      </Chapter>
      <Chapter title="Architecture">
        <ol className="flow" lang="en">{project.flow.map((step, i) =>
          <li key={step}>{i > 0 && <ArrowRight size={15} aria-hidden/>}{step}</li>)}</ol>
        <p>{project.architecture}</p>
      </Chapter>
      <Chapter title="Retrospective"><p>{project.retrospective}</p></Chapter>
      <Chapter title="Links"><Destinations project={project}/></Chapter>
      <Link className="next-project flex items-center justify-between" href={"/projects/" + next.slug} lang="en">
        <span>Next project</span><strong className="flex items-center">{next.title}<ArrowRight/></strong>
      </Link>
    </main>
    <Footer/>
  </>;
}
