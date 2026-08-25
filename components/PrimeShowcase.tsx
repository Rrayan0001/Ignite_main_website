'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Camera, ArrowUpRight } from 'lucide-react';
import styles from './PrimeShowcase.module.css';

const SHOWCASE_IMAGES = [
  { src: '/prime-gallery/IMG_1170.jpg', alt: 'Ignite Prime — Power Racks & Heavy Bag Zone' },
  { src: '/prime-gallery/IMG_1171.jpg', alt: 'Ignite Prime — Functional Training Area' },
  { src: '/prime-gallery/IMG_1172.jpg', alt: 'Ignite Prime — Equipment Floor' },
  { src: '/prime-gallery/IMG_1173.jpg', alt: 'Ignite Prime — Strength Section' },
  { src: '/prime-gallery/IMG_1174.jpg', alt: 'Ignite Prime — Cable Machines' },
  { src: '/prime-gallery/IMG_1175.jpg', alt: 'Ignite Prime — Dumbbell Rack' },
  { src: '/prime-gallery/IMG_1176.jpg', alt: 'Ignite Prime — Training Floor' },
  { src: '/prime-gallery/IMG_1177.jpg', alt: 'Ignite Prime — Gym Interior' },
  { src: '/prime-gallery/IMG_1178.jpg', alt: 'Ignite Prime — Fitness Machines' },
  { src: '/prime-gallery/IMG_1179.jpg', alt: 'Ignite Prime — Workout Area' },
];

export default function PrimeShowcase() {
  return (
    <section className={styles.section} id="prime-showcase">
      <div className={styles.header} data-aos="fade-up">
        <p className="label">
          <Camera size={14} color="var(--accent-tomato)" />
          <span>Inside Ignite Prime</span>
        </p>
        <div className="neon-line" style={{ marginTop: 16 }} />
        <h2 className="display-md" style={{ marginTop: 8 }}>
          EXPLORE <span style={{ color: 'var(--accent-tomato)' }}>IGNITE PRIME</span>.
        </h2>
        <p className="body-lg" style={{ maxWidth: 540, marginTop: 12 }}>
          Step inside our flagship Gandhi Nagar facility — premium equipment, CrossFit arena, and world-class ambiance.
        </p>
      </div>

      {/* Parallax infinite scroll — 2 rows moving opposite directions */}
      <div className={styles.scrollContainer}>
        {/* Row 1: scrolls left */}
        <div className={styles.row}>
          <div className={styles.track}>
            {[...SHOWCASE_IMAGES.slice(0, 5), ...SHOWCASE_IMAGES.slice(0, 5)].map((img, i) => (
              <div key={`r1-${i}`} className={styles.imageCard}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={420}
                  height={280}
                  className={styles.img}
                  loading="lazy"
                />
                <div className={styles.imgOverlay}>
                  <span className={styles.imgLabel}>IGNITE PRIME</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: scrolls right */}
        <div className={styles.row}>
          <div className={`${styles.track} ${styles.trackReverse}`}>
            {[...SHOWCASE_IMAGES.slice(5, 10), ...SHOWCASE_IMAGES.slice(5, 10)].map((img, i) => (
              <div key={`r2-${i}`} className={styles.imageCard}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={420}
                  height={280}
                  className={styles.img}
                  loading="lazy"
                />
                <div className={styles.imgOverlay}>
                  <span className={styles.imgLabel}>IGNITE PRIME</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.ctaRow} data-aos="fade-up">
        <Link href="/gallery" className="btn btn-outline" style={{ padding: '14px 24px' }}>
          <span>View Full Gallery</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
