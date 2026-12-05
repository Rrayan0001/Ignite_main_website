import Image from 'next/image';
import { Award, ShieldCheck } from 'lucide-react';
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

const trainers: Trainer[] = [
  {
    id: 't-4',
    name: 'Coach Sagar Mangale',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Fitness',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/trainer-sagar.jpg',
    pos: 'center 30%',
  },
  {
    id: 't-5',
    name: 'Coach Shivaraj B',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Fitness',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/trainer-shivaraj.jpg',
    pos: 'center 30%',
  },
  {
    id: 't-6',
    name: 'Coach Darshan Tabagond',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Fitness',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/trainer-darshan.jpg',
    pos: 'center 30%',
  },
  {
    id: 't-7',
    name: 'Coach Aishwarya K',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Fitness',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/trainer-aishwarya.jpg',
    pos: 'center 30%',
  },
  {
    id: 't-8',
    name: 'Coach Vinayak Chougale',
    role: 'Certified Personal Trainer',
    branch: 'Ignite Fitness',
    exp: 'Certified Coach',
    spec: ['Strength Training', 'Form Correction', 'Fat Loss'],
    img: '/trainer-vinayak.jpg',
    pos: 'center 30%',
  },
];

export default function TrainersSection() {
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
          <p className="body-lg" style={{ maxWidth: 560, marginTop: 12 }} data-aos="fade-down" data-aos-delay="300">
            Dedicated 1-on-1 certified trainers specializing in form correction, biomechanics, and goal transformation.
          </p>
        </div>

        <div className={styles.grid}>
          {trainers.map((t, i) => (
            <div key={t.id} className={`${styles.card} card-press`} id={`trainer-${t.id}`} data-aos="fade-up" data-aos-delay={i * 150}>
              <div className={styles.imgWrap}>
                <Image
                  src={t.img}
                  alt={t.name}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  style={{ objectFit: 'cover', objectPosition: t.pos ?? 'center' }}
                />
                <div className={styles.imgOverlay} />
                <span className={styles.expBadge}>{t.exp}</span>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.branchTag}>{t.branch}</div>
                <h3 className={styles.trainerName}>{t.name}</h3>
                <p className={styles.trainerRole}>{t.role}</p>

                <div className={styles.specs}>
                  {t.spec.map((s) => (
                    <span key={s} className={styles.specTag}>
                      <ShieldCheck size={12} /> {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
