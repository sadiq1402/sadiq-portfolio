import React, {useEffect} from "react";
import Nav from "../components/nav/Nav";
import Hero from "./hero/Hero";
import About from "./about/About";
import Featured from "./work/Featured";
import Work from "./work/Work";
import Experience from "./experience/Experience";
import Stack from "./stack/Stack";
import ContactSection from "./contactSection/ContactSection";
import FooterNew from "../components/footerNew/FooterNew";
import {StyleProvider} from "../contexts/StyleContext";
import {useLocalStorage} from "../hooks/useLocalStorage";
import {useReveal} from "../hooks/useReveal";
import "../theme.scss";

const Main = () => {
  const darkPref = window.matchMedia("(prefers-color-scheme: dark)");
  const [isDark, setIsDark] = useLocalStorage("isDark", darkPref.matches);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }, [isDark]);

  useReveal();

  const changeTheme = () => setIsDark(!isDark);

  return (
    <StyleProvider value={{isDark, changeTheme}}>
      <div className="site">
        <Nav />
        <main>
          <Hero />
          <About />
          <Featured />
          <Work />
          <Experience />
          <Stack />
          <ContactSection />
        </main>
        <FooterNew />
      </div>
    </StyleProvider>
  );
};

export default Main;
