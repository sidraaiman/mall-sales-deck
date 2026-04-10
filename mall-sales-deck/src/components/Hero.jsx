import { motion } from "framer-motion";
import { FiArrowDownRight } from "react-icons/fi";

function Hero({ data, stats }) {
  const jumpTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="hero" className="hero">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/hero-poster.jpg"
      >
        <source src={data.video} type="video/mp4" />
      </video>
      <div className="hero-overlay" />

      <div className="hero-content">
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          {data.kicker}
        </motion.p>
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {data.headline}
        </motion.h1>
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {data.subheadline}
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <button className="btn btn-gold" onClick={() => jumpTo("call-to-action")}>
            {data.ctaPrimary}
          </button>
          <button className="btn btn-outline" onClick={() => jumpTo("why-property")}>
            {data.ctaSecondary}
          </button>
        </motion.div>
      </div>

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
      >
        {stats.map((item) => (
          <article key={item.label} className="hero-stat-card">
            <p>{item.value}</p>
            <span>{item.label}</span>
          </article>
        ))}
      </motion.div>

      <button className="scroll-hint" onClick={() => jumpTo("why-property")}>
        <span>Explore Opportunity</span>
        <FiArrowDownRight />
      </button>
    </section>
  );
}

export default Hero;
