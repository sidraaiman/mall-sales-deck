import { motion } from "framer-motion";
import { FiArrowUpRight, FiMail, FiPhoneCall } from "react-icons/fi";

function CTA({ data }) {
  return (
    <section id={data.id} className="cta-section">
      <motion.div
        className="cta-shell"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-eyebrow">Call to Action</p>
        <h2>{data.title}</h2>
        <p>{data.subtitle}</p>

        <div className="cta-actions">
          {data.actions.map((action) => (
            <button key={action} className="cta-btn">
              <span>{action}</span>
              <FiArrowUpRight />
            </button>
          ))}
        </div>

        <div className="contact-line">
          <a href={`mailto:${data.contact.email}`}>
            <FiMail />
            {data.contact.email}
          </a>
          <a href={`tel:${data.contact.phone.replaceAll(" ", "")}`}>
            <FiPhoneCall />
            {data.contact.phone}
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default CTA;
