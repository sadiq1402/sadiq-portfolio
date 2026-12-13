import React, {useContext} from "react";
import StyleContext from "../../contexts/StyleContext";
import {useScrollSpy} from "../../hooks/useScrollSpy";
import {greeting, resumeFileName, socialMediaLinks} from "../../portfolio";
import avatar from "../../assets/images/sadiq-avatar.jpg";
import "./Rail.scss";

const links = [
  {id: "about", label: "About"},
  {id: "experience", label: "Experience"},
  {id: "work", label: "Work"},
  {id: "stack", label: "Stack"},
  {id: "contact", label: "Contact"}
];

const Rail = () => {
  const {isDark, changeTheme} = useContext(StyleContext);
  const active = useScrollSpy(links.map(l => l.id));

  return (
    <header className="rail" id="top">
      <div className="rail__avatar">
        <img src={avatar} alt="" width="176" height="176" />
      </div>
      <h1>{greeting.username}</h1>
      <p className="rail__role">{greeting.role}</p>
      <p className="rail__pitch">{greeting.pitch}</p>
      <p className="rail__status">
        <span className="dot" aria-hidden="true" />
        {greeting.status}
      </p>
      <nav className="rail__nav" aria-label="Sections">
        {links.map(link => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={active === link.id ? "on" : undefined}
            aria-current={active === link.id ? "true" : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="rail__foot">
        <a href={socialMediaLinks.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={socialMediaLinks.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={greeting.resumeLink} download="md_sadiq_hasan_ansari_resume.pdf" onClick={e => (e.currentTarget.download = resumeFileName())}>
          Résumé
        </a>
        <button type="button" onClick={changeTheme} aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}>
          {isDark ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
};

export default Rail;
