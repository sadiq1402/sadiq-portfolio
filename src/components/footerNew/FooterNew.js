import React from "react";
import {greeting, socialMediaLinks} from "../../portfolio";
import "./FooterNew.scss";

const FooterNew = () => (
  <footer className="footer">
    <span>
      © {new Date().getFullYear()} {greeting.username} · {greeting.location}
    </span>
    <span>{socialMediaLinks.website.replace("https://", "")}</span>
  </footer>
);

export default FooterNew;
