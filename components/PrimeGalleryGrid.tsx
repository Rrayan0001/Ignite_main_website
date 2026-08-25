'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import styles from './PrimeGalleryGrid.module.css';

const ALL_IMAGES = [
  { src: '/prime-gallery/IMG_1170.jpg', alt: 'Power Racks & Heavy Bag Zone', caption: 'Power Racks & Heavy Bag Zone' },
  { src: '/prime-gallery/IMG_1171.jpg', alt: 'Functional Training Area', caption: 'Functional Training Area' },
  { src: '/prime-gallery/IMG_1172.jpg', alt: 'Equipment Floor', caption: 'Equipment Floor' },
  { src: '/prime-gallery/IMG_1173.jpg', alt: 'Strength Section', caption: 'Strength Section' },
  { src: '/prime-gallery/IMG_1174.jpg', alt: 'Cable Machines', caption: 'Cable Machines' },
  { src: '/prime-gallery/IMG_1175.jpg', alt: 'Dumbbell Rack', caption: 'Dumbbell Rack' },
  { src: '/prime-gallery/IMG_1176.jpg', alt: 'Training Floor', caption: 'Training Floor' },
  { src: '/prime-gallery/IMG_1177.jpg', alt: 'Gym Interior', caption: 'Gym Interior' },
  { src: '/prime-gallery/IMG_1178.jpg', alt: 'Fitness Machines', caption: 'Fitness Machines' },
  { src: '/prime-gallery/IMG_1179.jpg', alt: 'Workout Area', caption: 'Workout Area' },
  { src: '/prime-gallery/IMG_1180.jpg', alt: 'Cardio Zone', caption: 'Cardio Zone' },
  { src: '/prime-gallery/IMG_1181.jpg', alt: 'Studio View', caption: 'Studio View' },
  { src: '/prime-gallery/IMG_1182.jpg', alt: 'Equipment Close-up', caption: 'Equipment Close-up' },
  { src: '/prime-gallery/IMG_1183.jpg', alt: 'Gym Ambiance', caption: 'Gym Ambiance' },
  { src: '/prime-gallery/IMG_1184.jpg', alt: 'Premium Fitness Equipment', caption: 'Premium Fitness Equipment' },
];

export default function PrimeGalleryGrid() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((idx: number) => setLightboxIndex(idx), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const goNext = useCallback(() =>
    setLightboxIndex(i => (i !== null ? (i + 1) % ALL_IMAGES.length : null)), []);
  const goPrev = useCallback(() =>
    setLightboxIndex(i => (i !== null ? (i - 1 + ALL_IMAGES.length) % ALL_IMAGES.length : null)), []);

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Lightbox: keyboard nav + background scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, closeLightbox, goNext, goPrev]);

  return (
    <section className={styles.section} id="prime-gallery-full">
      <div className={styles.header} data-aos="fade-up">
        <p className="label">
          <Flame size={14} color="var(--accent-tomato)" />
          <span>Ignite Prime Gallery</span>
        </p>
        <div className="neon-line" style={{ marginTop: 16 }} />
        <h2 className="display-md" style={{ marginTop: 8 }}>
          <span style={{ color: 'var(--accent-tomato)' }}>IGNITE PRIME</span> — GANDHI NAGAR
        </h2>
        <p className="body-lg" style={{ maxWidth: 540, marginTop: 12 }}>
          Our flagship facility featuring premium equipment, world-class ambiance, and the best CrossFit arena in Dharwad.
        </p>
      </div>

      <div className={styles.grid}>
        {ALL_IMAGES.map((img, i) => (
          <button
            key={img.src}
            className={styles.gridItem}
            onClick={() => openLightbox(i)}
            aria-label={`View ${img.caption}`}
            data-aos="fade-up"
            data-aos-delay={i * 50}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={600}
              height={400}
              className={styles.gridImg}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className={styles.gridOverlay}>
              <span className={styles.gridCaption}>{img.caption}</span>
              <span className={styles.gridBadge}>IGNITE PRIME</span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className={styles.lightbox}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            <button ref={closeBtnRef} className={styles.closeBtn} onClick={closeLightbox} aria-label="Close lightbox">
              <X size={24} />
            </button>

            <button className={styles.navBtn} onClick={goPrev} aria-label="Previous image" data-dir="prev">
              <ChevronLeft size={28} />
            </button>

            <div className={styles.lightboxImageWrap}>
              <Image
                src={ALL_IMAGES[lightboxIndex].src}
                alt={ALL_IMAGES[lightboxIndex].alt}
                width={1200}
                height={800}
                className={styles.lightboxImg}
                priority
              />
              <div className={styles.lightboxCaption}>
                <span className={styles.lightboxBadge}>IGNITE PRIME</span>
                <span>{ALL_IMAGES[lightboxIndex].caption}</span>
                <span className={styles.lightboxCounter}>{lightboxIndex + 1} / {ALL_IMAGES.length}</span>
              </div>
            </div>

            <button className={styles.navBtn} onClick={goNext} aria-label="Next image" data-dir="next">
              <ChevronRight size={28} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
