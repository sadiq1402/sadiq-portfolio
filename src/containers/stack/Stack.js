import React from "react";
import {skillCategories} from "../../portfolio";

const Stack = () => (
  <section id="stack" aria-labelledby="stack-title">
    <h2 className="label" id="stack-title">
      Stack
    </h2>
    <dl className="rows">
      {skillCategories.map(cat => (
        <div className="row" key={cat.category}>
          <dt className="row__when">{cat.category}</dt>
          <dd className="stack__skills">{cat.skills.join(", ")}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Stack;
