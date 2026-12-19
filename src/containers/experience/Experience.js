import React from "react";
import {experience} from "../../portfolio";
import "./Experience.scss";

const Experience = () => (
  <section className="pan pan--accent exp" id="experience" aria-labelledby="experience-title">
    <div className="wrap">
      <div className="sec-head exp__head">
        <div>
          <span className="eyebrow rv">Experience</span>
          <h2 className="sec-title rv" id="experience-title">
            Where I’ve <b>shipped</b>
          </h2>
        </div>
      </div>
      <ol className="exp__list">
        {experience.map((item, i) => (
          <li className="xc rv" key={item.role + item.company}>
            <div className="xc__side">
              <span className="xc__ix" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="xc__mono" aria-hidden="true">
                {item.company.charAt(0)}
              </span>
              <h3>{item.role}</h3>
              <p className="xc__meta">
                <b>{item.company}</b>
                <br />
                {item.dateLoc}
              </p>
              <ul className="tags">
                {item.tags.map(tag => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
            <ul className="xc__list">
              {item.bullets.map(b => (
                <li key={b.slice(0, 28)}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
