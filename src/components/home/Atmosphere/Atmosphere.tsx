'use client';

import React from 'react';
import styles from './Atmosphere.module.css';
import { CinematicReveal } from '../../ui/CinematicReveal/CinematicReveal';
import { Ear, Gem, Lamp } from 'lucide-react';

const features = [
  {
    icon: <Lamp size={20} strokeWidth={1.2} />,
    title: 'Amber Luminance',
    text: 'Bespoke lighting crafted to complement every dish, shifting warmth through the evening.',
  },
  {
    icon: <Ear size={20} strokeWidth={1.2} />,
    title: 'Acoustic Isolation',
    text: 'Engineered silence. Every table exists within its own intimate sound envelope.',
  },
  {
    icon: <Gem size={20} strokeWidth={1.2} />,
    title: 'Tactile Surfaces',
    text: 'Raw volcanic stone, brushed brass, and aged oak — materials that speak to the senses.',
  },
];

export const Atmosphere: React.FC = () => {
  return (
    <section id="atmosphere" className={`section ${styles.atmosphereSection}`}>
      <div className={styles.topDivider} />

      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <CinematicReveal direction="up" variant="fade">
            <span className={styles.kicker}>The Architecture of Taste</span>
          </CinematicReveal>

          <CinematicReveal delay={0.15} direction="up" variant="mask">
            <h2 className={styles.title}>
              Immersive.<br />
              <span className={styles.titleAccent}>Intimate.</span>
            </h2>
          </CinematicReveal>
        </div>

        {/* Editorial Diptych — Main image + overlapping side content */}
        <div className={styles.visualGrid}>
          {/* Main Image — dominant visual anchor */}
          <CinematicReveal delay={0.15} direction="right" variant="scale" className={styles.mainImageWrap}>
            <div className={styles.imageBox}>
              <img
                src="/fish_restaurant/images/atmosphere_main.png"
                alt="The main dining hall — volcanic stone, amber lighting"
                className={styles.image}
              />
              <div className={styles.imageGradient} />
            </div>
          </CinematicReveal>

          {/* Side Content — overlaps main image as composed unit */}
          <div className={styles.sideContent}>
            <CinematicReveal delay={0.35} direction="up" variant="blur">
              <p className={styles.description}>
                Designed to isolate you from the friction of the world. Our dining room pairs oceanic intimacy with elegant warmth — tactile textures, muted champagne light, and absolute acoustic perfection.
              </p>
            </CinematicReveal>

            <CinematicReveal delay={0.5} direction="up" variant="scale" className={styles.secondaryImageWrap}>
              <div className={styles.imageBoxSecondary}>
                <img
                  src="/fish_restaurant/images/atmosphere_secondary.png"
                  alt="The wine cellar — private tastings"
                  className={styles.image}
                />
              </div>
            </CinematicReveal>
          </div>
        </div>

        {/* Features Strip */}
        <CinematicReveal delay={0.2} direction="up" variant="fade">
          <div className={styles.featuresStrip}>
            {features.map((feat, i) => (
              <div key={i} className={styles.featureItem}>
                <span className={styles.featureIcon}>{feat.icon}</span>
                <h4 className={styles.featureTitle}>{feat.title}</h4>
                <p className={styles.featureText}>{feat.text}</p>
              </div>
            ))}
          </div>
        </CinematicReveal>
      </div>
    </section>
  );
};
