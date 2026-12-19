import React from "react";
import {about} from "../../portfolio";
import Counter from "../../components/counter/Counter";
import "./About.scss";

const Lead = ({text, highlight}) => {
  const i = text.indexOf(highlight);
  if (i === -1) return <h2 className="about__lead rv">{text}</h2>;
  return (
    <h2 className="about__lead rv">
      {text.slice(0, i)}
      <mark>{highlight}</mark>
      {text.slice(i + highlight.length)}
    </h2>
  );
};

const tones = ["", "stat--accent", "", "stat--dark"];

const About = () => (
  <section className="about wrap" id="about" aria-labelledby="about-title">
    <span className="eyebrow rv" id="about-title">
      About
    </span>
    <div className="about__grid">
      <Lead text={about.lead} highlight={about.highlight} />
      <div className="about__body rv" style={{"--rd": ".12s"}}>
        {about.paragraphs.map(p => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
    </div>
    <dl className="stats">
      {about.proof.map((item, i) => (
        <div className={`stat rv ${tones[i % tones.length]}`} key={item.unit} style={{"--rd": `${i * 0.08}s`}}>
          <dt className="stat__value">
            <Counter value={item.value} />
          </dt>
          <dd className="stat__unit">{item.unit}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default About;
