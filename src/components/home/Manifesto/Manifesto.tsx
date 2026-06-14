'use client';

import React from 'react';
import styles from './Manifesto.module.css';
import { CinematicReveal } from '../../ui/CinematicReveal/CinematicReveal';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Manifesto: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0.3, 0.6], ['0%', '-15%']);

  return (
    <section className={styles.manifestoSection}>
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        <CinematicReveal direction="none" variant="fade" delay={0.1}>
          <motion.div style={{ x }} className={styles.scrollText}>
            <span className={styles.word}>Darkness</span>
            <span className={styles.separator}>·</span>
            <span className={styles.word}>Salt</span>
            <span className={styles.separator}>·</span>
            <span className={styles.word}>Fire</span>
            <span className={styles.separator}>·</span>
            <span className={styles.wordAccent}>Perfection</span>
            <span className={styles.separator}>·</span>
            <span className={styles.word}>Darkness</span>
            <span className={styles.separator}>·</span>
            <span className={styles.word}>Salt</span>
            <span className={styles.separator}>·</span>
            <span className={styles.word}>Fire</span>
            <span className={styles.separator}>·</span>
            <span className={styles.wordAccent}>Perfection</span>
          </motion.div>
        </CinematicReveal>
      </div>

      <div className={styles.bottomEdge} />
    </section>
  );
};
