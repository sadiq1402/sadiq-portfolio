import React, {useCallback, useEffect, useRef, useState} from "react";
import {callTrace} from "../../portfolio";

const STEP_MS = 520;
const START_MS = 350;

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The full trace is visible at rest. It replays once when scrolled into view, and on demand.
const CallTrace = () => {
  const [shown, setShown] = useState(callTrace.length);
  const [running, setRunning] = useState(false);
  const timers = useRef([]);
  const root = useRef(null);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const play = useCallback(() => {
    clear();
    setRunning(true);
    setShown(0);
    callTrace.forEach((_, i) => {
      timers.current.push(setTimeout(() => setShown(i + 1), START_MS + i * STEP_MS));
    });
    timers.current.push(setTimeout(() => setRunning(false), START_MS + callTrace.length * STEP_MS));
  }, []);

  useEffect(() => {
    if (reducedMotion() || typeof IntersectionObserver === "undefined" || !root.current) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          play();
          observer.disconnect();
        }
      },
      {threshold: 0.5}
    );
    observer.observe(root.current);
    return () => {
      observer.disconnect();
      clear();
    };
  }, [play]);

  const total = START_MS + callTrace.length * STEP_MS;

  return (
    <figure className={`trace${running ? " trace--run" : ""}`} ref={root} aria-label="Example call trace from the calling platform">
      <div className="trace__bar">
        <span className="trace__title">call_trace</span>
        <span className="trace__chip">illustrative timings</span>
        <button type="button" className="trace__replay" onClick={play} disabled={running}>
          {running ? "Running" : "Replay"}
        </button>
      </div>
      <div className="trace__pb" aria-hidden="true">
        <i style={running ? {animationDuration: `${total}ms`} : undefined} />
      </div>
      <div className="trace__wave" aria-hidden="true">
        {Array.from({length: 38}, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <ol>
        {callTrace.map((step, i) => (
          <li key={step.t} className={i < shown ? "" : "pending"}>
            <span className="trace__t">{step.t}</span>
            <span className={`trace__tag trace__tag--${["SIP", "Handoff", "DTMF"].includes(step.tag) ? "hot" : "cool"}`}>{step.tag}</span>
            <span className="trace__text">{step.text}</span>
            <span className="trace__ms">{step.ms}</span>
          </li>
        ))}
      </ol>
      <p className="trace__note">Illustrative trace with example timings, not a recording.</p>
    </figure>
  );
};

export default CallTrace;
