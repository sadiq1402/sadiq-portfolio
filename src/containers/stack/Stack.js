import React from "react";
import {skillCategories, educationInfo} from "../../portfolio";
import "./Stack.scss";

// bento layout: order, grid span (of 12) and colour per category; anything new falls to the end at span 4
const layout = [
  {name: "Voice & Telephony", span: 7, tone: "accent", wave: true},
  {name: "Generative AI & LLMs", span: 5, tone: "dark"},
  {name: "Backend & APIs", span: 4},
  {name: "Cloud & MLOps", span: 4},
  {name: "Databases & Tools", span: 4},
  {name: "Observability", span: 3},
  {name: "Auth & Identity", span: 3},
  {name: "LLM Evaluation", span: 3},
  {name: "Languages", span: 3},
  {name: "Machine Learning", span: 6}
];

const ordered = () => {
  const known = layout
    .map(l => {
      const cat = skillCategories.find(c => c.category === l.name);
      return cat ? {...l, cat} : null;
    })
    .filter(Boolean);
  const rest = skillCategories.filter(c => !layout.some(l => l.name === c.category)).map(cat => ({name: cat.category, span: 4, cat}));
  return [...known, ...rest];
};

const pad = n => String(n).padStart(2, "0");

const Stack = () => {
  const cards = ordered();

  return (
    <section className="stack wrap" id="stack" aria-labelledby="stack-title">
      <div className="sec-head">
        <div>
          <span className="eyebrow rv">Stack</span>
          <h2 className="sec-title rv" id="stack-title">
            What I <b>build with</b>
          </h2>
        </div>
      </div>
      <div className="bn">
        {cards.map((item, i) => (
          <article className={`bc rv${item.tone ? ` bc--${item.tone}` : ""}`} key={item.name} style={{"--s": item.span, "--rd": `${(i % 3) * 0.07}s`}}>
            <header>
              <h3>{item.name}</h3>
              <span aria-hidden="true">{pad(i + 1)}</span>
            </header>
            <ul className="bc__chips">
              {item.cat.skills.map(skill => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            {item.wave && (
              <div className="bc__wave" aria-hidden="true">
                {Array.from({length: 44}, (_, k) => (
                  <i key={k} />
                ))}
              </div>
            )}
          </article>
        ))}
        <article className="bc bc--dark bc--edu rv" style={{"--s": 6}}>
          <header>
            <h3>Education</h3>
            <span aria-hidden="true">{pad(cards.length + 1)}</span>
          </header>
          <strong>
            {educationInfo.subHeader}, {educationInfo.schoolName.replace("Indian Institute of Technology, ", "IIT ")}
          </strong>
          <p className="mono">{educationInfo.duration}</p>
          <p>{educationInfo.note}</p>
        </article>
      </div>
    </section>
  );
};

export default Stack;
