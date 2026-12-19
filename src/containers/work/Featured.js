import React from "react";
import {featuredProject, projects} from "../../portfolio";
import CallTrace from "./CallTrace";
import "./Featured.scss";

const Title = ({text, highlight}) => {
  const i = highlight ? text.indexOf(highlight) : -1;
  if (i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <b>{highlight}</b>
      {text.slice(i + highlight.length)}
    </>
  );
};

const Featured = () => {
  const tags = (projects.find(p => p.featured) || {tags: []}).tags;

  return (
    <section className="pan pan--dark feat" id="featured" aria-labelledby="featured-title">
      <div className="wrap feat__grid">
        <div className="feat__copy">
          <span className="eyebrow rv">
            Featured · {featuredProject.year} · {featuredProject.status}
          </span>
          <h2 className="feat__title rv" id="featured-title">
            <Title text={featuredProject.name} highlight={featuredProject.highlight} />
          </h2>
          <p className="feat__lead rv">{featuredProject.description}</p>
          <div className="feat__case rv">
            {featuredProject.case.map(c => (
              <div key={c.label}>
                <h3>{c.label}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <ul className="feat__tags rv" aria-label="Technologies">
            {tags.map(tag => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        <div className="feat__trace rv" style={{"--rd": ".1s"}}>
          <CallTrace />
        </div>
      </div>
    </section>
  );
};

export default Featured;
