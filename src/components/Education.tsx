import { education } from "../data/education";
import { useReveal } from "../hooks/useReveal";

export function Education() {
  const headRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();

  return (
    <section id="education">
      <div className="sec-head reveal" ref={headRef}>
        <span className="sec-num">05 — Təhsil</span>
        <h2 className="sec-title">Təhsil yolum.</h2>
      </div>
      <div className="edu-grid reveal-stagger" ref={gridRef}>
        {education.map((item) => (
          <div className="edu-card" key={item.school}>
            <div className="edu-school">{item.school}</div>
            <div className="edu-degree">{item.degree}</div>
            <div className="edu-stats">
              {item.stats.map((stat) => (
                <div className="edu-stat" key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
