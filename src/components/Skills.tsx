import { skills } from "../data/skills";
import { useReveal } from "../hooks/useReveal";

function SkillGroupBlock({ label, items }: { label: string; items: string[] }) {
  const groupRef = useReveal<HTMLDivElement>();
  const rowRef = useReveal<HTMLDivElement>();

  return (
    <div className="stack-group reveal" ref={groupRef}>
      <div className="stack-label">{label}</div>
      <div className="pill-row reveal-stagger" ref={rowRef}>
        {items.map((item) => (
          <span className="pill" key={item}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const headRef = useReveal<HTMLDivElement>();

  return (
    <section id="stack">
      <div className="sec-head reveal" ref={headRef}>
        <span className="sec-num">02 — Bacarıqlar</span>
        <h2 className="sec-title">İşlətdiyim texnologiyalar.</h2>
      </div>

      {skills.map((group) => (
        <SkillGroupBlock key={group.label} label={group.label} items={group.items} />
      ))}
    </section>
  );
}
