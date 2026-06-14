'use client';

import React from 'react';
import styles from './Reservation.module.css';
import { Button } from '../../ui/Button/Button';
import { CinematicReveal } from '../../ui/CinematicReveal/CinematicReveal';
import { ShieldCheck, Wine, LockKeyhole, Clock, Utensils } from 'lucide-react';

export const Reservation: React.FC = () => {
  return (
    <section id="reservation" className={`section ${styles.reservationSection}`}>
      <div className={styles.topDivider} />
      <div className={styles.backgroundCanvas}>
        <div className={styles.glowOrb} />
        <div className={styles.glowOrbSecondary} />
      </div>

      <div className={`container ${styles.container}`}>
        <div className={styles.grid}>
          {/* Content Column — Narrative pillar */}
          <div className={styles.contentColumn}>
            <CinematicReveal direction="right" variant="fade">
              <span className={styles.kicker}>The Final Step</span>
            </CinematicReveal>

            <CinematicReveal delay={0.15} direction="up" variant="mask">
              <h2 className={styles.title}>
                Reserve Your<br />
                <span className={styles.titleAccent}>Experience.</span>
              </h2>
            </CinematicReveal>

            <CinematicReveal delay={0.3} direction="up" variant="fade">
              <p className={styles.description}>
                To maintain uncompromised quality of our daily catch, dining is by reservation only. Select your preferred evening, and our team will prepare for your arrival.
              </p>
            </CinematicReveal>

            <CinematicReveal delay={0.4} direction="up" variant="fade">
              <div className={styles.trustSignals}>
                <div className={styles.trustItem}>
                  <ShieldCheck className={styles.trustIcon} strokeWidth={1.2} size={20} />
                  <div className={styles.trustContent}>
                    <span className={styles.trustTitle}>Freshness Mandate</span>
                    <span className={styles.trustSub}>Every ingredient traced to source</span>
                  </div>
                </div>
                <div className={styles.trustItem}>
                  <Wine className={styles.trustIcon} strokeWidth={1.2} size={20} />
                  <div className={styles.trustContent}>
                    <span className={styles.trustTitle}>Sommelier Curation</span>
                    <span className={styles.trustSub}>Paired to your selection</span>
                  </div>
                </div>
                <div className={styles.trustItem}>
                  <LockKeyhole className={styles.trustIcon} strokeWidth={1.2} size={20} />
                  <div className={styles.trustContent}>
                    <span className={styles.trustTitle}>Private Dining</span>
                    <span className={styles.trustSub}>Absolute acoustic isolation</span>
                  </div>
                </div>
              </div>
            </CinematicReveal>
          </div>

          {/* Form Column — Balanced counterpart */}
          <div className={styles.formColumn}>
            <CinematicReveal delay={0.2} direction="up" variant="blur">
              <div className={styles.formCard}>
                <div className={styles.formHeader}>
                  <Utensils size={18} strokeWidth={1.2} className={styles.formHeaderIcon} />
                  <span className={styles.formHeaderText}>Table Reservation</span>
                </div>

                <div className={styles.formGrid}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Date</label>
                    <input type="date" className={styles.input} />
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Time</label>
                    <div className={styles.selectWrapper}>
                      <select className={styles.input}>
                        <option>19:00 — First Service</option>
                        <option>20:00 — Second Service</option>
                        <option>21:00 — Twilight Service</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Party Size</label>
                    <div className={styles.selectWrapper}>
                      <select className={styles.input}>
                        <option>2 Guests — Intimate</option>
                        <option>3–4 Guests — Standard</option>
                        <option>5+ Guests — Private Sanctum</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Name</label>
                    <input type="text" className={styles.input} placeholder="Your full name" />
                  </div>
                </div>

                <div className={styles.formAction}>
                  <Button variant="primary" size="lg" className={styles.submitBtn}>
                    Confirm Reservation
                  </Button>
                </div>

                <div className={styles.formFooter}>
                  <Clock size={14} strokeWidth={1.2} />
                  <span>Confirmation within 2 hours · Free cancellation 24h prior</span>
                </div>
              </div>
            </CinematicReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
