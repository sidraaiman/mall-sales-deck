import { motion } from "framer-motion";

function Stats({ stats }) {
  return (
    <div className="stats-grid">
      {stats.map((item, index) => (
        <motion.article
          key={item.label}
          className="stat-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.06 * (index + 1) }}
        >
          <h3>{item.value}</h3>
          <p>{item.label}</p>
        </motion.article>
      ))}
    </div>
  );
}

export default Stats;
