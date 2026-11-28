import React from "react";
import {featuredProject, projects} from "../../portfolio";
import CallTrace from "./CallTrace";
import "./Work.scss";

const Work = () => (
  <section id="work" aria-labelledby="work-title">
    <h2 className="label" id="work-title">
      Work
    </h2>

    <article className="flag">
      <div className="flag__head">
        <p className="flag__meta">
          <span className="flag__live">
            <span className="dot" aria-hidden="true" />
            {featuredProject.status}
          </span>
          <span>{featuredProject.year}</span>
          <span>{featuredProject.context}</span>
        </p>
        <h3>{featuredProject.name}</h3>
        <p className="flag__lead">{featuredProject.description}</p>
      </div>
      <div className="flag__case">
        {featuredProject.case.map(c => (
          <div key={c.label}>
            <h4>{c.label}</h4>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
      <CallTrace />
    </article>

    <div className="rows">
      {projects
        .filter(p => !p.featured)
        .map(p => (
          <article className="row" key={p.name}>
            <div className="row__when">
              {p.year} · {p.when}
            </div>
            <div>
              {p.link ? (
                <a className="row__link" href={p.link} target="_blank" rel="noopener noreferrer">
                  <h3>
                    <span className="underline">{p.name}</span> <span className="row__arrow">↗</span>
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </h3>
                </a>
              ) : (
                <h3>{p.name}</h3>
              )}
              <p className="row__text">{p.summary}</p>
              <ul className="tags">
                {p.tags.map(tag => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
    </div>
  </section>
);

export default Work;
