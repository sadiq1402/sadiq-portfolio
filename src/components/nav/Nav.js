import React, {useContext, useEffect, useState} from "react";
import StyleContext from "../../contexts/StyleContext";
import {useScrollSpy} from "../../hooks/useScrollSpy";
import {greeting, resumeFileName} from "../../portfolio";
import {Arrow, Download, Moon, Sun} from "../icons/Icons";
import "./Nav.scss";

const links = [
  {id: "about", label: "About"},
  {id: "work", label: "Work"},
  {id: "experience", label: "Experience"},
  {id: "stack", label: "Stack"}
];

const Nav = () => {
  const {isDark, changeTheme} = useContext(StyleContext);
  const active = useScrollSpy([...links.map(l => l.id), "contact"]);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    const onKey = e => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const close = () => setOpen(false);
  const themeLabel = isDark ? "Switch to light theme" : "Switch to dark theme";
  const themeIcon = isDark ? <Sun /> : <Moon />;

  return (
    <header className={`nav${solid ? " nav--solid" : ""}${open ? " nav--open" : ""}`}>
      <div className="wrap nav__in">
        <nav className="nav__links" aria-label="Sections">
          {links.map(link => (
            <a key={link.id} href={`#${link.id}`} className={active === link.id ? "on" : undefined} aria-current={active === link.id ? "true" : undefined}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="nav__logo" href="#top" aria-label={`${greeting.username}, back to top`} onClick={close}>
          {greeting.logoInitials}
        </a>

        <div className="nav__end">
          <button type="button" className="nav__icon nav__theme" onClick={changeTheme} aria-label={themeLabel}>
            {themeIcon}
          </button>
          <a className="btn btn--line nav__resume" href={greeting.resumeLink} download={resumeFileName} aria-label="Download résumé (PDF)">
            <span>Résumé</span>
            <i aria-hidden="true">
              <Download />
            </i>
          </a>
          <a className="btn btn--soft nav__cta" href="#contact">
            Contact me
            <i aria-hidden="true">
              <Arrow />
            </i>
          </a>
          <button
            type="button"
            className="nav__icon nav__burger"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="nav__menu" id="nav-menu">
        {[...links, {id: "contact", label: "Contact"}].map(link => (
          <a key={link.id} href={`#${link.id}`} onClick={close} className={active === link.id ? "on" : undefined}>
            {link.label}
          </a>
        ))}
        <div className="nav__menu-foot">
          <a href={greeting.resumeLink} download={resumeFileName}>
            Résumé
          </a>
          <button type="button" onClick={changeTheme}>
            {themeIcon}
            {isDark ? "Light" : "Dark"} theme
          </button>
        </div>
      </div>
    </header>
  );
};

export default Nav;
