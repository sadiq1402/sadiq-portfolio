import React, {useEffect, useRef, useState} from "react";

const DURATION = 1700;

const parse = value => {
  const match = String(value).match(/^([\d,]+)(.*)$/);
  if (!match) return null;
  return {target: Number(match[1].replace(/,/g, "")), commas: match[1].includes(","), suffix: match[2]};
};

const format = (n, commas) => (commas ? n.toLocaleString("en-US") : String(n));

// Counts up once when scrolled into view. The final value is always the rendered
// default and the screen-reader text, so nothing depends on the animation running.
const Counter = ({value}) => {
  const parsed = parse(value);
  const [shown, setShown] = useState(parsed ? parsed.target : 0);
  const ref = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!parsed || reduced || typeof IntersectionObserver === "undefined" || !ref.current) return undefined;

    let frame;
    const io = new IntersectionObserver(
      entries => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = now => {
          const t = Math.min(1, (now - start) / DURATION);
          setShown(Math.round(parsed.target * (1 - Math.pow(1 - t, 4))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setShown(0);
        frame = requestAnimationFrame(tick);
      },
      {threshold: 0.6}
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!parsed) return <span>{value}</span>;

  return (
    <span ref={ref}>
      <span className="visually-hidden">{value}</span>
      <span aria-hidden="true">
        {format(shown, parsed.commas)}
        {parsed.suffix}
      </span>
    </span>
  );
};

export default Counter;
