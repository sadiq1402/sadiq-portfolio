import React from "react";
import {greeting, marquee} from "../../portfolio";
import {Arrow, Pin, Star} from "../../components/icons/Icons";
import cutout from "../../assets/images/sadiq-cutout.webp";
import "./Hero.scss";

const chips = [
  {label: "SIP", tone: "accent"},
  {label: "LiveKit", tone: "accent"},
  {label: "RAG", tone: "dark"},
  {label: "FastAPI", tone: "soft"}
];

const RING_TEXT = "VOICE AGENTS · RAG · SIP · ";

const Band = ({items, className}) => {
  const set = items.map(item => (
    <React.Fragment key={item}>
      <span>{item}</span>
      <Star />
    </React.Fragment>
  ));
  return (
    <div className={`band ${className}`}>
      <div className="band__track">
        {set}
        {set.map(node => React.cloneElement(node, {key: `b-${node.key}`}))}
        {set.map(node => React.cloneElement(node, {key: `c-${node.key}`}))}
        {set.map(node => React.cloneElement(node, {key: `d-${node.key}`}))}
      </div>
    </div>
  );
};

const Hero = () => {
  const last = greeting.headline.length - 1;

  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero__tri" aria-hidden="true" />
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="hero__status" style={{"--d": ".15s"}}>
              <span className="dot" aria-hidden="true" />
              {greeting.status}
            </p>
            <h1 id="hero-title" className="hero__title">
              <span className="visually-hidden">{greeting.username}, </span>
              {greeting.headline.map((line, i) => (
                <span className="ln" key={line}>
                  <span style={{"--d": `${0.25 + i * 0.1}s`}}>{i === last ? <b>{line}</b> : line}</span>
                </span>
              ))}
            </h1>
            <p className="hero__lead" style={{"--d": ".8s"}}>
              {greeting.intro}
            </p>
            <div className="hero__cta" style={{"--d": ".95s"}}>
              <a className="btn btn--accent" href="#contact">
                Hire me
                <i aria-hidden="true">
                  <Arrow />
                </i>
              </a>
              <a className="btn btn--line" href="#work">
                See my work
                <i aria-hidden="true">
                  <Arrow />
                </i>
              </a>
            </div>
            <ul className="hero__chips" style={{"--d": "1.1s"}} aria-label="Core stack">
              {chips.map((chip, i) => (
                <li key={chip.label} className={`chip chip--${chip.tone}`} style={{"--b": `${-i * 1.1}s`}}>
                  {chip.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="stage">
            <div className="stage__ph">
              <div className="stage__disc" />
              <img className="stage__me" src={cutout} width="595" height="967" alt={`Portrait of ${greeting.username}`} />
            </div>
            <div className="stage__badge fl">
              <div className="badge">
                <strong>1000+</strong>
                <span>concurrent interactions on enterprise agents</span>
              </div>
            </div>
            <div className="stage__ring fl" style={{"--b": "-2s"}} aria-hidden="true">
              <div className="ring">
                <svg className="ring__text" viewBox="0 0 122 122">
                  <defs>
                    <path id="ring-path" d="M61 61m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" />
                  </defs>
                  <text>
                    <textPath href="#ring-path">{RING_TEXT}</textPath>
                  </text>
                </svg>
                <span className="ring__star">
                  <Star />
                </span>
              </div>
            </div>
            <div className="stage__loc fl" style={{"--b": "-1s"}}>
              <span className="loc">
                <Pin />
                {greeting.location}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="bands" aria-hidden="true">
        <Band items={marquee.top} className="band--accent" />
        <Band items={marquee.bottom} className="band--dark" />
      </div>
    </>
  );
};

export default Hero;
