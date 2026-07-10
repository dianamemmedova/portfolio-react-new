import { experience } from "../data/experience";
import { useReveal } from "../hooks/useReveal";

export function Experience() {
  const headRef = useReveal<HTMLDivElement>();
  const timelineRef = useReveal<HTMLDivElement>();

  return (
    <section id="experience">
      <div className="sec-head reveal" ref={headRef}>
        <span className="sec-num">04 — Təcrübə</span>
        <h2 className="sec-title">İş yolum.</h2>
      </div>

      <div className="timeline reveal" ref={timelineRef}>
        {experience.map((item) => (
          <div className="tl-item" key={item.company}>
            <span className="tl-date">{item.date}</span>
            <h3 className="tl-role">{item.role}</h3>
            <span className="tl-company">{item.company}</span>
            <p className="tl-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
