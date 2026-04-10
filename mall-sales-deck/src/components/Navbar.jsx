import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiMenu } from "react-icons/fi";
import { navItems } from "../data/mallData";

function Navbar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((section) => observer.observe(section));
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <motion.header
      className={`nav-wrap ${scrolled ? "nav-scrolled" : ""}`}
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="nav-shell">
        <button className="brand" onClick={() => scrollTo("hero")}>
          <span className="brand-mark" />
          <span>Dubai Mall Opportunity</span>
        </button>

        <nav className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${active === item.id ? "active" : ""}`}
              onClick={() => scrollTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button className="top-cta" onClick={() => scrollTo("call-to-action")}>
          Invest <FiArrowUpRight />
        </button>

        <button className="menu-btn" onClick={() => setOpen((v) => !v)}>
          <FiMenu />
        </button>
      </div>

      {open && (
        <div className="mobile-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`mobile-link ${active === item.id ? "active" : ""}`}
              onClick={() => scrollTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </motion.header>
  );
}

export default Navbar;
