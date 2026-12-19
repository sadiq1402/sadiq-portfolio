import React from "react";
import {projects, socialMediaLinks} from "../../portfolio";
import {Arrow} from "../../components/icons/Icons";
import {covers} from "./ProjectCovers";
import "./Work.scss";

const Card = ({project, index}) => {
  const cover = covers[project.idx];
  const body = (
    <>
      <div className="pj__cvw">
        <div className="pj__cv" style={{background: cover ? cover.bg : "var(--chip)"}}>
          {cover && cover.art}
        </div>
        <b className="pj__no">{project.idx}</b>
      </div>
      <h3>
        {project.name}
        {project.link && (
          <>
            {" "}
            <span className="pj__out" aria-hidden="true">
              ↗
            </span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </>
        )}
      </h3>
      <p>{project.tagline}</p>
      <ul className="tags">
        {project.tags.map(tag => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <span className="pj__status">{project.status}</span>
    </>
  );

  return (
    <li className="pj__item rv" style={{"--rd": `${(index % 4) * 0.08}s`}}>
      {project.link ? (
        <a className="pj__card" href={project.link} target="_blank" rel="noopener noreferrer">
          {body}
        </a>
      ) : (
        <div className="pj__card">{body}</div>
      )}
    </li>
  );
};

const Work = () => (
  <section className="work wrap" id="work" aria-labelledby="work-title">
    <div className="sec-head">
      <div>
        <span className="eyebrow rv">Selected work</span>
        <h2 className="sec-title rv" id="work-title">
          Latest <b>Projects</b>
        </h2>
      </div>
      <a className="btn btn--soft rv" href={socialMediaLinks.github} target="_blank" rel="noopener noreferrer">
        All on GitHub
        <i aria-hidden="true">
          <Arrow />
        </i>
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    </div>

    <ul className="pj">
      {projects.map((p, i) => (
        <Card key={p.name} project={p} index={i} />
      ))}
      <li className="pj__item pj__item--cta rv" style={{"--rd": `${(projects.length % 4) * 0.08}s`}}>
        <a className="pj__card" href={socialMediaLinks.github} target="_blank" rel="noopener noreferrer">
          <div className="pj__cvw">
            <div className="pj__cv">
              <svg className="pj__big-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 12.5l9-9M5 3.5h7.5V11" />
              </svg>
            </div>
            <b className="pj__no pj__no--sm">GH</b>
          </div>
          <h3>More on GitHub</h3>
          <p>Code for the solo projects and everything else I ship in the open.</p>
          <span className="pj__status">github.com/sadiq1402</span>
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </li>
    </ul>
  </section>
);

export default Work;
