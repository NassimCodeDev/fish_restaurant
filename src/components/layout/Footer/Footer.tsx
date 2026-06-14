'use client';

import React from 'react';
import styles from './Footer.module.css';
import { CinematicReveal } from '../../ui/CinematicReveal/CinematicReveal';
import { MapPin, Phone, Globe, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.topDivider} />

      <div className={`container ${styles.container}`}>
        {/* Signature Strip */}
        <CinematicReveal direction="up" variant="fade">
          <div className={styles.signatureStrip}>
            <h3 className={styles.signatureText}>
              Where the ocean meets<br />
              <span className={styles.signatureAccent}>absolute craft.</span>
            </h3>
            <a href="#reservation" className={styles.signatureCta}>
              <span>Reserve Now</span>
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
          </div>
        </CinematicReveal>

        <div className={styles.divider} />

        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <h4 className={styles.brandName}>
              T<span className={styles.brandAccent}>halassa</span>
            </h4>
            <p className={styles.brandDesc}>
              The ocean's most elusive offerings, curated through uncompromising culinary precision.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <Globe size={18} strokeWidth={1.2} />
              </a>
            </div>
          </div>

          <div className={styles.linksCol}>
            <h5 className={styles.colTitle}>Location</h5>
            <address className={styles.address}>
              <div className={styles.addressItem}>
                <MapPin size={14} strokeWidth={1.2} className={styles.addressIcon} />
                <span>The Marina Abyss<br />Pier 44, Obsidian Coast</span>
              </div>
              <div className={styles.addressItem}>
                <Phone size={14} strokeWidth={1.2} className={styles.addressIcon} />
                <span>+1 (555) 019-8472</span>
              </div>
            </address>
          </div>

          <div className={styles.linksCol}>
            <h5 className={styles.colTitle}>Details</h5>
            <ul className={styles.list}>
              <li>Tues–Sun: 18:00 – 23:00</li>
              <li>Dress Code: Dark & Elegant</li>
              <li>Exclusive Valet Service</li>
              <li>Reservation Required</li>
            </ul>
          </div>

          <div className={styles.linksCol}>
            <h5 className={styles.colTitle}>Navigate</h5>
            <ul className={styles.list}>
              <li><a href="#signature">Our Story</a></li>
              <li><a href="#menu">The Curation</a></li>
              <li><a href="#atmosphere">Atmosphere</a></li>
              <li><a href="#reservation">Reserve</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Thalassa Destination Dining. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
