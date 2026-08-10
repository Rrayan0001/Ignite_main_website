'use client';

import { Trophy } from 'lucide-react';
import styles from './AchievementsSection.module.css';

export default function AchievementsSection() {
  return (
    <section className={`section ${styles.section}`} id="achievements">
      <div className="container">
        {/* Header */}
        <div className={styles.header} data-aos="fade-up">
          <p className="label" style={{ color: '#FFD700' }}>OUR MILESTONES & RECOGNITION</p>
          <div className="gold-line" style={{ margin: '14px auto 20px' }} />
          <h2 className={styles.title}>
            ACHIEVEMENTS & <span className={styles.accent}>MILESTONES</span>.
          </h2>
          <p className={styles.sub}>
            Stay tuned! Our milestones and member achievement records will be updated here soon.
          </p>
        </div>

        {/* Blank Content Area / Placeholder */}
        <div
          style={{
            minHeight: '200px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px dashed var(--border-subtle)',
            borderRadius: '8px',
            padding: '40px',
            textAlign: 'center',
            color: 'var(--text-muted)',
            marginTop: '32px',
          }}
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <Trophy size={32} color="#FFD700" style={{ opacity: 0.6 }} />
            <p style={{ fontSize: '14px', letterSpacing: '0.05em' }}>
              Achievements content section reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

