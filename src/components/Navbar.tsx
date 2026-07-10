import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={scrolled ? "scrolled" : ""}>
      <div className="logo">
        diana<span>.dev</span>
      </div>
      <ul className="nav-links">
        <li>
          <a href="#about">Haqqımda</a>
        </li>
        <li>
          <a href="#stack">Bacarıqlar</a>
        </li>
        <li>
          <a href="#projects">Layihələr</a>
        </li>
        <li>
          <a href="#experience">Təcrübə</a>
        </li>
        <li>
          <a href="#contact">Əlaqə</a>
        </li>
      </ul>
    </nav>
  );
}
