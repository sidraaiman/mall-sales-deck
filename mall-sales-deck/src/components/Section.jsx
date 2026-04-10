import { motion } from "framer-motion";
import Stats from "./Stats";

function Section({ id, eyebrow, title, subtitle, image, stats, cards, children }) {
  return (
    <section id={id} className="deck-section">
      <div className="section-shell">
        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          {eyebrow}
        </motion.p>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          {title}
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.14 }}
        >
          {subtitle}
        </motion.p>

        {image && (
          <motion.div
            className="section-media"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.16 }}
          >
            <img src={image} alt={title} loading="lazy" />
          </motion.div>
        )}

        {stats?.length > 0 && <Stats stats={stats} />}

        {cards?.length > 0 && (
          <div className="card-grid">
            {cards.map((card, index) => (
              <motion.article
                key={card.title}
                className="value-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.08 * (index + 1) }}
              >
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </motion.article>
            ))}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}

export default Section;
