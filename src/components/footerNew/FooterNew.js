import React from "react";
import {greeting} from "../../portfolio";
import "./FooterNew.scss";

const FooterNew = () => (
  <footer className="footer">
    <span>
      © {new Date().getFullYear()} {greeting.username} · {greeting.location}
    </span>
    <span>sadiq-ai.dev</span>
  </footer>
);

export default FooterNew;
