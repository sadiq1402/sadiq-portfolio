import {useEffect, useState} from "react";

// Returns the id of the last section whose top has passed 35% of the viewport.
export const useScrollSpy = ids => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = ids[0];
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, {passive: true});
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return active;
};
