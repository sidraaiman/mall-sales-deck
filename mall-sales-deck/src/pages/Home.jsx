import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiCalendar, FiCompass, FiLayers } from "react-icons/fi";
import CTA from "../components/CTA";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Section from "../components/Section";
import {
  ctaData,
  eventsPlatform,
  heroData,
  propertyStats,
  sectionData,
  whyProperty,
} from "../data/mallData";

const moduleIcons = {
  events: FiCalendar,
  sponsorship: FiCompass,
  leasing: FiLayers,
};

function Home() {
  const [activeModule, setActiveModule] = useState(eventsPlatform.modules[0].id);

  const selectedModule = useMemo(
    () => eventsPlatform.modules.find((module) => module.id === activeModule),
    [activeModule]
  );

  const SelectedIcon = moduleIcons[selectedModule.id] || FiCalendar;

  return (
    <div className="app-bg">
      <Navbar />

      <main>
        <Hero data={heroData} stats={propertyStats} />

        <Section {...whyProperty} />

        {sectionData.map((item) => (
          <Section key={item.id} {...item} />
        ))}

        <Section
          id={eventsPlatform.id}
          eyebrow={eventsPlatform.eyebrow}
          title={eventsPlatform.title}
          subtitle={eventsPlatform.subtitle}
          image={eventsPlatform.image}
        >
          <div className="module-tabs">
            {eventsPlatform.modules.map((module) => (
              <button
                key={module.id}
                className={`tab-btn ${activeModule === module.id ? "active" : ""}`}
                onClick={() => setActiveModule(module.id)}
              >
                {module.name}
              </button>
            ))}
          </div>

          <motion.article
            key={selectedModule.id}
            className="module-panel"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <header>
              <SelectedIcon />
              <h3>{selectedModule.name}</h3>
            </header>
            <p>{selectedModule.detail}</p>
            <ul>
              {selectedModule.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </motion.article>
        </Section>

        <CTA data={ctaData} />
      </main>
    </div>
  );
}

export default Home;
