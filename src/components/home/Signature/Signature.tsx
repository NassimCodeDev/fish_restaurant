'use client';

import React from 'react';
import styles from './Signature.module.css';
import { CinematicReveal } from '../../ui/CinematicReveal/CinematicReveal';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Signature: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const yImage = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section id="signature" className={`section ${styles.signatureSection}`}>
      {/* Section Divider */}
      <div className={styles.topDivider} />

      <div className={`container ${styles.container}`}>
        {/* Counter / Stats Bar */}
        <CinematicReveal direction="up" variant="fade">
          <div className={styles.statsBar}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>7</span>
              <span className={styles.statLabel}>Years of Excellence</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statNumber}>40+</span>
              <span className={styles.statLabel}>Species Sourced Daily</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statNumber}>6hr</span>
              <span className={styles.statLabel}>Catch-to-Plate Maximum</span>
            </div>
          </div>
        </CinematicReveal>

        {/* Editorial Composition: Image + Text as ONE unit */}
        <div className={styles.grid}>
          {/* Image Column — renders first in DOM, sits behind text in z-order */}
          <motion.div style={{ y: yImage }} className={styles.imageColumn}>
            <CinematicReveal delay={0.2} direction="up" variant="scale" fullWidth>
              <div className={styles.imageWrapper}>
                <img
                  src="/fish_restaurant/images/chef.png"
                  alt="Chef Elias preparing signature dish with precision"
                  className={styles.image}
                />
                <div className={styles.imageCaption}>
                  <span className={styles.captionText}>In pursuit of perfection</span>
                </div>
              </div>
            </CinematicReveal>
          </motion.div>

          {/* Text Column — overlaps image as editorial card */}
          <div className={styles.textColumn}>
            <CinematicReveal direction="right" variant="fade">
              <span className={styles.kicker}>Philosophy</span>
            </CinematicReveal>

            <CinematicReveal delay={0.3} direction="up" variant="mask">
              <h2 className={styles.statement}>
                We don't merely prepare seafood. We capture the exact moment when the ocean's raw power becomes{' '}
                <span className={styles.textAccent}>absolute luxury.</span>
              </h2>
            </CinematicReveal>

            <CinematicReveal delay={0.55} direction="up" variant="fade">
              <div className={styles.author}>
                <div className={styles.authorImage}>
                  <span className={styles.authorInitial}>E</span>
                </div>
                <div className={styles.details}>
                  <span className={styles.name}>Elias Thorne</span>
                  <span className={styles.role}>Executive Chef & Founder</span>
                </div>
              </div>
            </CinematicReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
