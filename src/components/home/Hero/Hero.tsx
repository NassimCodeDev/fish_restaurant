'use client';

import React from 'react';
import styles from './Hero.module.css';
import { Button } from '../../ui/Button/Button';
import { CinematicReveal } from '../../ui/CinematicReveal/CinematicReveal';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.1]);

  return (
    <section className={styles.hero}>
      {/* Parallax Background Canvas */}
      <motion.div style={{ y, scale }} className={styles.visualCanvas}>
        <div className={styles.heroImage} />
        <div className={styles.overlay} />
        <div className={styles.vignetteTop} />
        <div className={styles.vignetteBottom} />
      </motion.div>

      {/* Ambient Coral Glow */}
      <div className={styles.ambientGlow} />

      {/* Content — Single composed narrative unit over image */}
      <motion.div style={{ opacity }} className={`container ${styles.content}`}>
        <CinematicReveal delay={0.3} variant="fade" direction="none">
          <div className={styles.kickerWrapper}>
            <span className={styles.kickerLine} />
            <span className={styles.kicker}>Destination Seafood · Est. 2019</span>
            <span className={styles.kickerLine} />
          </div>
        </CinematicReveal>

        <div className={styles.headlineBlock}>
          <CinematicReveal delay={0.5} variant="mask" direction="up">
            <h1 className={styles.title}>
              <span className={styles.titleLine}>Absolute</span>
              <span className={styles.titleAccent}>Freshness.</span>
            </h1>
          </CinematicReveal>
        </div>

        <div className={styles.lowerContent}>
          <CinematicReveal delay={0.75} variant="blur" direction="up">
            <p className={styles.description}>
              An uncompromising destination for marine gastronomy. What the sea 
              yields at its peak — presented with precision, warmth, and fire.
            </p>
          </CinematicReveal>

          <CinematicReveal delay={0.95} variant="fade" direction="up">
            <div className={styles.actions}>
              <Button variant="primary" size="lg">Secure Your Table</Button>
              <Button variant="outline" size="lg">Explore the Menu</Button>
            </div>
          </CinematicReveal>

          <CinematicReveal delay={1.1} variant="fade" direction="none">
            <div className={styles.heroBadge}>
              <span className={styles.badgeStar}>★★★</span>
              <span className={styles.badgeText}>Michelin-recognized · Obsidian Coast</span>
            </div>
          </CinematicReveal>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 1.5 }}
        className={styles.scrollIndicator}
      >
        <span className={styles.scrollText}>Discover</span>
        <span className={styles.scrollLine}>
          <ArrowDown size={14} strokeWidth={1.5} />
        </span>
      </motion.div>
    </section>
  );
};
