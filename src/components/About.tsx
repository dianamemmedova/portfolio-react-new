import { useReveal } from "../hooks/useReveal";

export function About() {
  const headRef = useReveal<HTMLDivElement>();
  const cardRef = useReveal<HTMLDivElement>();
  const textRef = useReveal<HTMLDivElement>();

  return (
    <section id="about">
      <div className="sec-head reveal" ref={headRef}>
        <span className="sec-num">01 — Haqqımda</span>
        <h2 className="sec-title">
          Kod yazmağı sevən <br />
          bir frontend developer.
        </h2>
      </div>
      <div className="about-grid">
        <div className="about-card reveal" ref={cardRef}>
          <div className="stat-row">
            <span className="stat-label">Yer</span>
            <span className="stat-value">Baku, AZ</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Rol</span>
            <span className="stat-value">Frontend Developer</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Universitet</span>
            <span className="stat-value">BEU '26</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">GPA</span>
            <span className="stat-value">91.92</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Qəbul balı</span>
            <span className="stat-value">643</span>
          </div>
        </div>
        <div className="about-text reveal" ref={textRef}>
          <p>
            <strong>Uniser Group</strong> şirkətində anbar və logistika idarəetmə sistemləri
            üzərində işləyirəm, paralel olaraq <strong>Uniser Group</strong>-da frontend
            developer təcrübəçisi kimi enterprise Angular admin panellər qururam.
          </p>
          <p>
            4-cü kurs Kompüter Mühəndisliyi tələbəsiyəm (BEU) və{" "}
            <span className="highlight">"Gələcəyi Yazanlar"</span> təqaüd proqramı ilə Div
            Academy-də full-stack development öyrənirəm (60% burslu).
          </p>
          <p>
            Bu günə qədər Angular 19 üzərində 6-dan çox tam layihə qurmuşam — musiqi
            platformasından tutmuş restoran sifariş sisteminə qədər. Hədəfim{" "}
            <span className="highlight">middle developer</span> səviyyəsinə çatmaq və hər
            gün bir az daha yaxşılaşmaqdır.
          </p>
        </div>
      </div>
    </section>
  );
}
