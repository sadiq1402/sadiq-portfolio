import React, {useEffect} from "react";
import Rail from "../components/rail/Rail";
import About from "./about/About";
import Experience from "./experience/Experience";
import Work from "./work/Work";
import Stack from "./stack/Stack";
import ContactSection from "./contactSection/ContactSection";
import FooterNew from "../components/footerNew/FooterNew";
import {StyleProvider} from "../contexts/StyleContext";
import {useLocalStorage} from "../hooks/useLocalStorage";
import "../theme.scss";

const Main = () => {
  const darkPref = window.matchMedia("(prefers-color-scheme: dark)");
  const [isDark, setIsDark] = useLocalStorage("isDark", darkPref.matches);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const changeTheme = () => setIsDark(!isDark);

  return (
    <StyleProvider value={{isDark, changeTheme}}>
      <div className="site">
        <div className="shell">
          <Rail />
          <div className="col">
            <main>
              <About />
              <Experience />
              <Work />
              <Stack />
              <ContactSection />
            </main>
            <FooterNew />
          </div>
        </div>
      </div>
    </StyleProvider>
  );
};

export default Main;
