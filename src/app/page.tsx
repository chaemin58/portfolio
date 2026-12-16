import { ArrowDown, ArrowUpRight, BookOpen, Github } from "lucide-react";
import { Gallery } from "@/components/gallery";
import { CopyEmail } from "@/components/copy-email";
import { ProjectLink } from "@/components/project";
import { Footer } from "@/components/footer";
import { projects, profile, skills, activities } from "@/data/projects";

function Hero() {
  return <section id="home" className="hero" aria-labelledby="headline">
    <div lang="en">
      <p className="eyebrow flex items-center">Frontend Developer</p>
      <h1 id="headline">
        <span className="line"><span>From ideas</span></span>{" "}
        <span className="line"><span>to interfaces<span className="period">.</span></span></span>
      </h1>
    </div>
    <div className="intro">
      <p>사용자의 경험을 고민하고,<br/>아이디어를 실제 서비스로 구현하는<br/>프론트엔드 개발자.</p>
      <div className="actions flex items-center" lang="en">
        <a href="#projects" className="pill">Explore Projects <ArrowDown size={18}/></a>
        <a href={profile.github} className="text-link" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={18}/>
        </a>
      </div>
    </div>
  </section>;
}

function About() {
  return <section id="about" className="section about" aria-labelledby="about-title">
    <div className="split" data-reveal>
      <h2 id="about-title" lang="en">About Me</h2>
      <div className="bio">
        <h3>안녕하세요, 프론트엔드 개발자 유채민입니다.</h3>
        <p>제가 만든 화면을 직접 써보며 어디서 기다리게 되는지, 어떤 동작을 반복하게 되는지 살핍니다. Taskify에서는 카드가 표시되는 순서를, DayHOP에서는 한 번 본 체험을 다시 찾는 과정을 개선했습니다.</p>
        <p>팀 프로젝트에서 2~3시간을 고민해도 풀리지 않는 문제는 서로 공유하자는 규칙을 함께 정했습니다. UMC 모바일 스터디에서는 리더를 맡아 질문과 배운 점을 나눌 수 있는 노션 게시판을 제안하고 만들었습니다.</p>
        <p>새 기술을 도입할 때는 지금 겪는 문제에 꼭 필요한지 먼저 따져봅니다. 사용자가 편하게 쓰고 동료가 계속 개선할 수 있는 서비스를 만들고 싶습니다.</p>
      </div>
    </div>
    <div className="split sub" data-reveal>
      <h3 lang="en">Experience</h3>
      <ul>{activities.map(([period, name, detail]) =>
        <li data-step key={name}><span className="date">{period}</span><div>{name}<span className="activity">{detail}</span></div></li>)}</ul>
    </div>
    <div className="split sub" data-reveal>
      <h3 lang="en">Technical Skills</h3>
      <dl lang="en">{skills.map(([label, value]) =>
        <div data-step key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </section>;
}

function Contact() {
  return <section className="section contact split" id="contact" aria-labelledby="contact-title" data-reveal>
    <h2 lang="en" id="contact-title">Contact</h2>
    <div>
      <div className="address flex items-center" data-step>
        <a href={"mailto:" + profile.email}>{profile.email}</a>
        <CopyEmail email={profile.email}/>
      </div>
      <div className="flex flex-wrap gap-x-6">
        <a href={profile.github} className="text-link" target="_blank" rel="noreferrer" lang="en" data-step>
          <Github size={18}/> GitHub <ArrowUpRight size={17}/>
        </a>
        <a href={profile.tistory} className="text-link" target="_blank" rel="noreferrer" data-step>
          <BookOpen size={18}/> 티스토리 <ArrowUpRight size={17}/>
        </a>
      </div>
    </div>
  </section>;
}

export default function Home() {
  return <>
    <main id="main" className="wrap" tabIndex={-1}>
      <Hero/>
      <Gallery count={projects.length}>
        {projects.map(project => <ProjectLink key={project.slug} project={project}/>)}
      </Gallery>
      <About/>
      <Contact/>
    </main>
    <Footer/>
  </>;
}
