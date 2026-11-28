import React from "react";
import {experience, educationInfo} from "../../portfolio";

const Experience = () => (
  <section id="experience" aria-labelledby="experience-title">
    <h2 className="label" id="experience-title">
      Experience
    </h2>
    <div className="rows">
      {experience.map(item => (
        <article className="row" key={item.role}>
          <div className="row__when">{item.dateLoc.replace(" · Remote", "")}</div>
          <div>
            <h3>
              {item.role} <small>{item.company}</small>
            </h3>
            <ul className="row__list">
              {item.bullets.map(b => (
                <li key={b.slice(0, 28)}>{b}</li>
              ))}
            </ul>
            <ul className="tags">
              {item.tags.map(tag => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
      <article className="row">
        <div className="row__when">{educationInfo.duration}</div>
        <div>
          <h3>
            {educationInfo.subHeader} <small>{educationInfo.schoolName}</small>
          </h3>
          <p className="row__text">{educationInfo.note}</p>
        </div>
      </article>
    </div>
  </section>
);

export default Experience;
