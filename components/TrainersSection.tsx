'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Award, ChevronLeft, ChevronRight, Crown, Dumbbell, ShieldCheck } from 'lucide-react';
import { lenisRef } from '@/lib/lenisInstance';
import styles from './TrainersSection.module.css';

type Trainer = {
  id: string;
  name: string;
  role: string;
  branch: string;
  exp: string;
  spec: string[];
  img: string;
  pos?: string;
};

type Branch = 'fitness' | 'prime';

const fitnessTrainers: Trainer[] = [
  {
    id: 'f-1',
    name: 'Coach Sagar Mangale',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Fitness',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/trainer-sagar.jpg',
    pos: 'center 30%',
  },
  {
    id: 'f-2',
    name: 'Coach Shivaraj B',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Fitness',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/trainer-shivaraj.jpg',
    pos: 'center 30%',
  },
  {
    id: 'f-3',
    name: 'Coach Darshan Tabagond',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Fitness',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/trainer-darshan.jpg',
    pos: 'center 30%',
  },
  {
    id: 'f-4',
    name: 'Coach Aishwarya K',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Fitness',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/trainer-aishwarya.jpg',
    pos: 'center 30%',
  },
  {
    id: 'f-5',
    name: 'Coach Vinayak Chougale',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Fitness',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/trainer-vinayak.jpg',
    pos: 'center 30%',
  },
];

const primeTrainers: Trainer[] = [
  {
    id: 'p-1',
    name: 'Coach Harish T',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Prime',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/prime-trainers/harish-t.jpg',
  },
  {
    id: 'p-2',
    name: 'Coach Praveen K',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Prime',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/prime-trainers/praveen-k.jpg',
  },
  {
    id: 'p-3',
    name: 'Coach Rohan P',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Prime',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/prime-trainers/rohan-p.jpg',
  },
  {
    id: 'p-4',
    name: 'Coach Soubhagya S',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Prime',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/prime-trainers/soubhagya-s.jpg',
  },
  {
    id: 'p-5',
    name: 'Coach Suhani P',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Prime',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/prime-trainers/suhani-p.jpg',
  },
  {
    id: 'p-6',
    name: 'Coach Vijay K',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Prime',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/prime-trainers/vijay-k.jpg',
  },
  {
    id: 'p-7',
    name: 'Coach Vinod B',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Prime',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/prime-trainers/vinod-b.jpg',
  },
];

function TrainerCarousel({ trainers, branch }: { trainers: Trainer[]; branch: Branch }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const frameRef = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  const nearestIndex = useCallback((track: HTMLDivElement) => {
    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-card]'));
    let nearest = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const distance = Math.abs(card.offsetLeft - track.scrollLeft);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    return nearest;
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? Math.min(1, Math.max(0, track.scrollLeft / max)) : 0);
    setActive(nearestIndex(track));
  }, [nearestIndex]);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-card]'));
    const target = cards[Math.max(0, Math.min(index, cards.length - 1))];
    if (!target) return;
    track.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      if (frameRef.current !== null) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        measure();
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    measure();

    return () => {
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [measure]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !trackRef.current) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: trackRef.current.scrollLeft,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 4) {
      dragRef.current.moved = true;
      trackRef.current.classList.add(styles.dragging);
    }
    trackRef.current.scrollLeft = dragRef.current.startScroll - dx;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    dragRef.current.active = false;
    const track = trackRef.current;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    track.classList.remove(styles.dragging);
    if (dragRef.current.moved) scrollToIndex(nearestIndex(track));
  };

  return (
    <div className={styles.carousel}>
      <div className={styles.carouselToolbar}>
        <span className={styles.controlsLabel}>Drag, scroll or swipe</span>
        <div className={styles.controls}>
          <button className={styles.arrow} aria-label="Previous trainer" onClick={() => scrollToIndex(active - 1)}>
            <ChevronLeft size={18} />
          </button>
          <button className={styles.arrow} aria-label="Next trainer" onClick={() => scrollToIndex(active + 1)}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        className={styles.track}
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {trainers.map((t, i) => {
          const distance = i - active;
          const scale = 1 - Math.min(Math.abs(distance), 3) * 0.045;
          const rotate = Math.max(-10, Math.min(10, -distance * 5));
          return (
            <article
              key={t.id}
              id={`trainer-${t.id}`}
              data-card
              className={`${styles.card} ${i === active ? styles.cardActive : ''}`}
              style={
                {
                  '--card-scale': scale,
                  '--card-rotate': `${rotate}deg`,
                  animationDelay: `${Math.min(i, 6) * 70}ms`,
                } as React.CSSProperties
              }
            >
              <div className={styles.imgWrap}>
                <Image
                  src={t.img}
                  alt={t.name}
                  fill
                  draggable={false}
                  sizes="(max-width: 900px) 82vw, (max-width: 1400px) 33vw, 400px"
                  style={{ objectFit: 'cover', objectPosition: t.pos ?? 'center' }}
                />
                <div className={styles.imgOverlay} />
                <span className={styles.expBadge}>{t.exp}</span>
                <span className={styles.branchBadge}>{t.branch}</span>
              </div>

              <div className={styles.cardBody}>
                <h4 className={styles.trainerName}>{t.name}</h4>
                <p className={styles.trainerRole}>{t.role}</p>
                <div className={styles.specs}>
                  {t.spec.map((s) => (
                    <span key={s} className={styles.specTag}>
                      <ShieldCheck size={12} /> {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className={styles.carouselFooter}>
        <div
          className={styles.progress}
          role="progressbar"
          aria-label={`${branch === 'prime' ? 'Ignite Prime' : 'Ignite Fitness'} trainers`}
          aria-valuemin={1}
          aria-valuemax={trainers.length}
          aria-valuenow={active + 1}
        >
          <span style={{ width: `${Math.max(progress * 100, 100 / trainers.length)}%` }} />
        </div>
        <span className={styles.counter}>
          {String(active + 1).padStart(2, '0')} <span className={styles.counterDivider}>/</span> {String(trainers.length).padStart(2, '0')}
        </span>
        <span className={styles.swipeHint}>
          Swipe to explore <ChevronRight size={13} />
        </span>
      </div>
    </div>
  );
}

function BranchBlock({ branch, trainers }: { branch: Branch; trainers: Trainer[] }) {
  const isPrime = branch === 'prime';
  const Icon = isPrime ? Crown : Dumbbell;

  return (
    <div
      className={`${styles.branch} ${isPrime ? styles.branchPrime : styles.branchFitness}`}
      id={isPrime ? 'prime-trainers' : 'fitness-trainers'}
    >
      <div className={styles.branchHead} data-aos="fade-up">
        <div className={styles.branchIdentity}>
          <span className={styles.branchIcon}>
            <Icon size={20} />
          </span>
          <div>
            <span className={styles.branchEyebrow}>{isPrime ? 'Premium Branch' : 'Flagship Branch'}</span>
            <h3 className={styles.branchTitle}>
              IGNITE <span>{isPrime ? 'PRIME' : 'FITNESS'}</span>
            </h3>
          </div>
        </div>
        <p className={styles.branchDesc}>
          {isPrime
            ? 'The premium coaching team — precision training, elevated facility and individual attention.'
            : 'Our flagship coaching team — biomechanics-led strength, conditioning and transformation.'}
        </p>
      </div>

      <TrainerCarousel trainers={trainers} branch={branch} />
    </div>
  );
}

export default function TrainersSection() {
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const target = document.getElementById(hash);
      if (!target) return;
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, { offset: -96, duration: 1.1 });
      } else {
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 96, behavior: 'smooth' });
      }
    };

    const timer = window.setTimeout(scrollToHash, 200);
    window.addEventListener('hashchange', scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  return (
    <section className={`section ${styles.section}`} id="trainers">
      <div className="container">
        <div className={styles.header}>
          <p className="label" data-aos="fade-down">
            <Award size={14} color="var(--accent-tomato)" />
            <span>Certified Fitness Coaching</span>
          </p>
          <div className="neon-line" style={{ marginTop: 16 }} data-aos="fade-down" data-aos-delay="100" />
          <h2 className="display-md" style={{ marginTop: 8 }} data-aos="fade-down" data-aos-delay="200">
            MEET OUR <span style={{ color: 'var(--accent-tomato)' }}>TRAINERS</span>.
          </h2>
          <p className="body-lg" style={{ maxWidth: 620, marginTop: 12 }} data-aos="fade-down" data-aos-delay="300">
            Dedicated 1-on-1 certified trainers across both branches, specializing in form correction, biomechanics, and goal transformation.
          </p>
        </div>

        <BranchBlock branch="fitness" trainers={fitnessTrainers} />
        <BranchBlock branch="prime" trainers={primeTrainers} />
      </div>
    </section>
  );
}
