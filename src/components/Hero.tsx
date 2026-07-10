import { useEffect, useState } from "react";

const NAME = "Diana Məmmədova";
const ROLE = "Frontend Developer";

export function Hero() {
  const [typedName, setTypedName] = useState("");
  const [typedRole, setTypedRole] = useState("");
  const [phase, setPhase] = useState<"name" | "role" | "done">("name");

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      let i = 0;
      const nameInterval = setInterval(() => {
        setTypedName(NAME.slice(0, i + 1));
        i++;
        if (i >= NAME.length) {
          clearInterval(nameInterval);
          setTimeout(() => setPhase("role"), 150);
        }
      }, 55);
    }, 400);

    return () => clearTimeout(startTimeout);
  }, []);

  useEffect(() => {
    if (phase !== "role") return;
    let i = 0;
    const roleInterval = setInterval(() => {
      setTypedRole(ROLE.slice(0, i + 1));
      i++;
      if (i >= ROLE.length) {
        clearInterval(roleInterval);
        setPhase("done");
      }
    }, 45);
    return () => clearInterval(roleInterval);
  }, [phase]);

  return (
    <section className="hero">
      <div className="eyebrow">
        <span className="dot"></span> Baku, Azerbaijan — Frontend Developer
      </div>

      <div className="code-block">
        <div>
          <span className="kw">const</span> <span className="key">developer</span>{" "}
          <span className="brace">=</span> <span className="brace">{"{"}</span>
        </div>
        <div>
          &nbsp;&nbsp;name: <span className="str">"{typedName}</span>
          {phase === "name" && <span className="caret"></span>}
          <span className="str">"</span>,
        </div>
        <div>
          &nbsp;&nbsp;role: <span className="str">"{typedRole}</span>
          {phase === "role" && <span className="caret"></span>}
          <span className="str">"</span>,
        </div>
        <div>
          &nbsp;&nbsp;stack: [<span className="str">"Angular"</span>,{" "}
          <span className="str">"React"</span>, <span className="str">"TypeScript"</span>],
        </div>
        <div>
          &nbsp;&nbsp;learning: <span className="str">"Node.js & PostgreSQL"</span>
        </div>
        <div className="brace">{"}"}</div>
      </div>

      <h1 className="hero-title">
        <span className="accent">İnterfeysləri  canlandırıram</span>,<br />
        kodu isə səliqəyə salıram.
      </h1>
      <p className="hero-sub">
        Angular və React ilə interaktiv veb tətbiqlər qururam. Hazırda Uniser Group-da
        frontend developer təcrübəçisiyəm və backend inkişafını öyrənirəm.
      </p>

      <div className="hero-cta">
        <a href="#projects" className="btn btn-primary">
          Layihələrə bax →
        </a>
        <a href="#contact" className="btn btn-outline">
          Əlaqə saxla
        </a>
      </div>

      <div className="scroll-hint">
        <div className="line"></div> AŞAĞI SÜRÜŞDÜR
      </div>
    </section>
  );
}
