"use client";

import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";

export function Gallery({ count, children }: { count: number; children: React.ReactNode }) {
  const [grid, setGrid] = useState(true);
  return <section id="projects" className="section" aria-labelledby="project-title">
    <div className="section-heading flex items-center justify-between">
      <h2 id="project-title" lang="en">Selected Projects<sup>({String(count).padStart(2, "0")})</sup></h2>
      <div className="switch flex items-center" role="group" aria-label="프로젝트 보기 방식">
        <button type="button" aria-label="그리드 보기" title="그리드 보기" aria-pressed={grid} onClick={() => setGrid(true)}><LayoutGrid size={19}/></button>
        <button type="button" aria-label="목록 보기" title="목록 보기" aria-pressed={!grid} onClick={() => setGrid(false)}><List size={21}/></button>
      </div>
    </div>
    <div className={grid ? "work-grid" : "work-list"}>{children}</div>
  </section>;
}
