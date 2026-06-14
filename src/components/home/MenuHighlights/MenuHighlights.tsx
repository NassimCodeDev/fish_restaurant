'use client';

import React from 'react';
import styles from './MenuHighlights.module.css';
import { CinematicReveal } from '../../ui/CinematicReveal/CinematicReveal';
import { Flame, Droplets, Shell } from 'lucide-react';

const highlights = [
  {
    id: 1,
    title: "Abyssal Caviar",
    description: "Delicate Beluga caviar served on chilled sea stone with lightly smoked crème fraîche and warm brioche.",
    price: "$210",
    tag: "Signature",
    image: "/fish_restaurant/images/caviar.png",
    icon: <Shell size={18} strokeWidth={1.2} />,
  },
  {
    id: 2,
    title: "Deep-Sea Plancha",
    description: "Wild catch seared to perfection over oak wood, cured with rich saffron infusion and wild sea asparagus.",
    price: "$85",
    tag: "Chef's Choice",
    image: "/fish_restaurant/images/plancha.png",
    icon: <Flame size={18} strokeWidth={1.2} />,
  },
  {
    id: 3,
    title: "Obsidian Lobster",
    description: "Slow-roasted in cultured butter over open flame, finished with freshly shaved white truffle and raw sea salt.",
    price: "$135",
    tag: "Most Loved",
    image: "/fish_restaurant/images/lobster.png",
    icon: <Droplets size={18} strokeWidth={1.2} />,
  }
];

export const MenuHighlights: React.FC = () => {
  return (
    <section id="menu" className={`section ${styles.menuSection}`}>
      {/* Section background contrast */}
      <div className={styles.bgLayer} />
      
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <CinematicReveal direction="up" variant="fade">
            <span className={styles.kicker}>The Curation</span>
          </CinematicReveal>

          <CinematicReveal delay={0.15} direction="up" variant="mask">
            <h2 className={styles.title}>
              A Daily Homage<br />
              to the <span className={styles.titleAccent}>Ocean.</span>
            </h2>
          </CinematicReveal>

          <CinematicReveal delay={0.3} direction="up" variant="fade">
            <p className={styles.subtitle}>
              Our offerings are dictated by the tides. We serve only what the sea yields at its absolute peak of flavor, texture, and brilliance.
            </p>
          </CinematicReveal>
        </div>

        <div className={styles.gallery}>
          {highlights.map((item, index) => (
            <CinematicReveal
              key={item.id}
              delay={0.1}
              direction="up"
              variant="fade"
              fullWidth
            >
              <article className={`${styles.galleryItem} ${index % 2 !== 0 ? styles.offsetItem : ''}`}>
                <div className={styles.imageBox}>
                  <div className={styles.image} style={{ backgroundImage: `url(${item.image})` }} />
                  <div className={styles.imageOverlay} />
                  <span className={styles.itemTag}>
                    {item.icon}
                    {item.tag}
                  </span>
                </div>

                <div className={styles.content}>
                  <div className={styles.contentInner}>
                    <div className={styles.headerRow}>
                      <h3 className={styles.itemName}>{item.title}</h3>
                      <span className={styles.price}>{item.price}</span>
                    </div>
                    <p className={styles.itemDescription}>{item.description}</p>
                    <div className={styles.underline} />
                  </div>
                </div>
              </article>
            </CinematicReveal>
          ))}
        </div>

        <CinematicReveal delay={0.2} direction="up" variant="fade">
          <div className={styles.actionContainer}>
            <a href="#" className={styles.linkButton}>
              <span className={styles.linkText}>View Complete Menu</span>
              <span className={styles.arrow}>→</span>
            </a>
          </div>
        </CinematicReveal>
      </div>
    </section>
  );
};
