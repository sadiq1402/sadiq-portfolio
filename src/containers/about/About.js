import React from "react";
import {about} from "../../portfolio";
import "./About.scss";

const Lead = ({text, highlight}) => {
  const i = text.indexOf(highlight);
  if (i === -1) return <p>{text}</p>;
  return (
    <p>
      {text.slice(0, i)}
      <mark>{highlight}</mark>
      {text.slice(i + highlight.length)}
    </p>
  );
};

const About = () => (
  <section className="about" id="about" aria-labelledby="about-title">
    <h2 className="label" id="about-title">
      About
    </h2>
    <Lead text={about.lead} highlight={about.highlight} />
    {about.paragraphs.map(p => (
      <p key={p.slice(0, 24)}>{p}</p>
    ))}
    <dl className="proof">
      {about.proof.map(item => (
        <div key={item.unit}>
          <dd className="proof__value">{item.value}</dd>
          <dd className="proof__unit">{item.unit}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default About;
