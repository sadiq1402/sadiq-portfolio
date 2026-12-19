import React, {useEffect, useState} from "react";
import {contactInfo, socialMediaLinks, greeting, resumeFileName} from "../../portfolio";
import {Arrow} from "../../components/icons/Icons";
import "./ContactSection.scss";

const clock = () =>
  new Intl.DateTimeFormat("en-IN", {hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata"}).format(new Date());

const LocalTime = () => {
  const [now, setNow] = useState(clock);
  useEffect(() => {
    const id = setInterval(() => setNow(clock()), 30000);
    return () => clearInterval(id);
  }, []);
  return <>{now.toUpperCase()} IST</>;
};

const ContactSection = () => {
  // "Let's build something." -> "Let's build" / "something."
  const words = contactInfo.heading.split(" ");
  const last = words.pop();

  return (
    <section className="pan pan--dark contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact__in">
        <span className="eyebrow rv">Contact</span>
        <h2 className="contact__big rv" id="contact-title">
          <span className="contact__r1">
            <span>{words.join(" ")}</span>
            <a className="contact__hire" href={`mailto:${contactInfo.email}`}>
              <span>Hire me</span>
              <Arrow />
            </a>
          </span>
          <span className="contact__r2">{last}</span>
        </h2>

        <div className="contact__row">
          <p className="rv">{contactInfo.subtitle}</p>
          <div className="contact__btns rv">
            <a className="btn btn--accent" href={`mailto:${contactInfo.email}`}>
              {contactInfo.email}
              <i aria-hidden="true">
                <Arrow />
              </i>
            </a>
            <a className="btn btn--panel" href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>
              {contactInfo.phone}
              <i aria-hidden="true">
                <Arrow />
              </i>
            </a>
          </div>
        </div>

        <dl className="contact__foot rv">
          <div>
            <dt>Based in</dt>
            <dd>{greeting.location}</dd>
          </div>
          <div>
            <dt>Local time</dt>
            <dd>
              <LocalTime />
            </dd>
          </div>
          <div>
            <dt>Elsewhere</dt>
            <dd>
              <a href={socialMediaLinks.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>{" "}
              ·{" "}
              <a href={socialMediaLinks.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>{" "}
              ·{" "}
              <a href={socialMediaLinks.website}>{socialMediaLinks.website.replace("https://", "")}</a>
            </dd>
          </div>
          <div>
            <dt>Résumé</dt>
            <dd>
              <a href={greeting.resumeLink} download="md_sadiq_hasan_ansari_resume.pdf" onClick={e => (e.currentTarget.download = resumeFileName())}>
                Download PDF
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default ContactSection;
