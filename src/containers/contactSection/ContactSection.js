import React from "react";
import {contactInfo, socialMediaLinks, greeting} from "../../portfolio";
import "./ContactSection.scss";

const ContactSection = () => (
  <section className="contact" id="contact" aria-labelledby="contact-title">
    <span className="label">Contact</span>
    <h2 id="contact-title">{contactInfo.heading}</h2>
    <p className="contact__subtitle">{contactInfo.subtitle}</p>
    <a className="contact__email" href={`mailto:${contactInfo.email}`}>
      {contactInfo.email}
    </a>
    <div className="contact__links">
      <a className="btn btn--solid" href={greeting.resumeLink} download="Sadiq-Hasan-Resume.pdf">
        Résumé PDF
      </a>
      <a className="btn" href={socialMediaLinks.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
      <a className="btn" href={socialMediaLinks.github} target="_blank" rel="noopener noreferrer">
        GitHub
      </a>
    </div>
  </section>
);

export default ContactSection;
