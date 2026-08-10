import Link from 'next/link';
import { MapPin, Phone, Clock, ArrowLeft, Flame, Coffee, ShieldCheck, Users, Dumbbell } from 'lucide-react';
import {
  BRANCH_2_ADDRESS,
  BRANCH_2_MAP_EMBED,
  PRIME_CONTACTS_DISPLAY,
  PRIME_PHONE_1,
  PRIME_OPERATING_HOURS_WEEKDAY,
  PRIME_OPERATING_HOURS_SUNDAY,
  CAFE_HOURS,
  GENERAL_MEMBERSHIP_PLANS,
  PERSONAL_TRAINING_PLANS,
} from '@/lib/constants';
import styles from './page.module.css';

export const metadata = {
  title: 'Ignite Prime (Gandhi Nagar) — Official Rates & Facilities | IGNITE FITNESS Gym Dharwad',
  description: 'Visit Ignite Prime in Gandhi Nagar, Dharwad. Official gym membership rates, personal training plans, CrossFit arena, and in-house Ignite Cafe.',
};

export default function GandhinagarBranchPage() {
  return (
    <main>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent} data-aos="fade-up">
          <Link href="/branches" className={styles.backLink}>
            <ArrowLeft size={16} />
            <span>Back to Branches</span>
          </Link>
          <p className="label">Branch 2 · Ignite Prime</p>
          <h1 className={styles.heroTitle}>
            <span className={styles.accent}>IGNITE PRIME</span>.
          </h1>
          <p className={styles.heroSub}>
            Our flagship facility in Gandhi Nagar featuring CrossFit, an in-house nutrition cafe, and 1-on-1 personal training.
          </p>
        </div>
      </section>

      {/* Details Section */}
      <section className={styles.detailsSection}>
        <div className="container">
          <div className={styles.grid}>
            {/* Left Column: Info */}
            <div className={styles.infoColumn}>
              {/* Address */}
              <div className={styles.infoCard} data-aos="fade-up">
                <div className={styles.infoCardHeader}>
                  <MapPin size={20} color="var(--accent-tomato)" />
                  <h3 className={styles.infoCardTitle}>ADDRESS</h3>
                </div>
                <p className={styles.infoCardText}>{BRANCH_2_ADDRESS}</p>
              </div>

              {/* Phone */}
              <div className={styles.infoCard} data-aos="fade-up" data-aos-delay="100">
                <div className={styles.infoCardHeader}>
                  <Phone size={20} color="var(--accent-tomato)" />
                  <h3 className={styles.infoCardTitle}>DESK CONTACT</h3>
                </div>
                <a href={`tel:${PRIME_PHONE_1}`} className={styles.phoneLink}>{PRIME_CONTACTS_DISPLAY}</a>
              </div>

              {/* Hours */}
              <div className={styles.infoCard} data-aos="fade-up" data-aos-delay="200">
                <div className={styles.infoCardHeader}>
                  <Clock size={20} color="var(--accent-tomato)" />
                  <h3 className={styles.infoCardTitle}>GYM TIMINGS</h3>
                </div>
                <p className={styles.infoCardText}>{PRIME_OPERATING_HOURS_WEEKDAY}</p>
                <p className={styles.infoCardText} style={{ color: 'var(--accent-tomato)', fontWeight: 600 }}>{PRIME_OPERATING_HOURS_SUNDAY}</p>
              </div>

              {/* Cafe Hours */}
              <div className={styles.infoCard} data-aos="fade-up" data-aos-delay="300">
                <div className={styles.infoCardHeader}>
                  <Coffee size={20} color="var(--accent-tomato)" />
                  <h3 className={styles.infoCardTitle}>IGNITE CAFE HOURS</h3>
                </div>
                <p className={styles.infoCardText}>{CAFE_HOURS}</p>
              </div>
            </div>

            {/* Right Column: Map */}
            <div className={styles.mapColumn}>
              <div className={styles.mapWrap} data-aos="fade-up" data-aos-delay="100">
                <iframe
                  src={BRANCH_2_MAP_EMBED}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.85)' }}
                  allowFullScreen
                  loading="lazy"
                  title="Ignite Prime Gandhi Nagar Map"
                />
              </div>
            </div>
          </div>

          {/* Pricing Rate Cards */}
          <div className={styles.rateSection} data-aos="fade-up">
            <h2 className={styles.rateTitle}>
              OFFICIAL <span className={styles.accent}>PRICING & PACKAGES</span>
            </h2>
            
            <div className={styles.rateGrid}>
              {/* General Membership Rate Card */}
              <div className={`${styles.rateCard} card-press`}>
                <div className={styles.rateCardHeader}>
                  <div>
                    <h3 className={styles.rateCardTitle}>GENERAL MEMBERSHIP</h3>
                    <p className={styles.rateSublabel}>Gym & Functional Training Access</p>
                  </div>
                  <span className={styles.rateCardBadge}>Reg Fee ₹500</span>
                </div>

                <div className={styles.rateTable}>
                  {GENERAL_MEMBERSHIP_PLANS.map((plan) => (
                    <div key={plan.id} className={styles.rateRow}>
                      <div>
                        <div className={styles.rateLabel}>{plan.duration}</div>
                        <div className={styles.rateSublabel}>Registration Fee: ₹{plan.regFee}</div>
                      </div>
                      <div className={styles.rateMath}>
                        <span>₹{plan.fee.toLocaleString()}</span>
                        <span className={styles.rateMathSub}>(+ ₹{plan.regFee})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal Training Rate Card */}
              <div className={`${styles.rateCard} card-press`}>
                <div className={styles.rateCardHeader}>
                  <div>
                    <h3 className={styles.rateCardTitle}>PERSONAL TRAINING</h3>
                    <p className={styles.rateSublabel}>1-on-1 & Group of 2 Certified Coaching</p>
                  </div>
                  <span className={styles.rateCardBadge}>Reg Fee ₹500</span>
                </div>

                <div className={styles.rateTable}>
                  {PERSONAL_TRAINING_PLANS.map((pt) => (
                    <div key={pt.id} className={styles.rateRow}>
                      <div>
                        <div className={styles.rateLabel}>
                          {pt.duration} <span style={{ fontSize: 12, color: 'var(--accent-tomato)' }}>({pt.type})</span>
                        </div>
                        <div className={styles.rateSublabel}>
                          Reg: ₹{pt.regFee} {pt.perPerson ? '· per person' : ''}
                        </div>
                      </div>
                      <div className={styles.rateMath}>
                        <span>₹{pt.fee.toLocaleString()}</span>
                        {pt.perPerson && <span className={styles.rateMathSub}>/ person</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className={styles.featuresSection} data-aos="fade-up">
            <h2 className={styles.featuresTitle}>FACILITY <span className={styles.accent}>FEATURES</span></h2>
            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <Flame size={28} color="var(--accent-tomato)" />
                <h4 className={styles.featureTitle}>CrossFit & High-Intensity Arena</h4>
                <p className={styles.featureDesc}>Full CrossFit rig, ropes, sleds, and space for high-intensity group workouts.</p>
              </div>
              <div className={styles.featureCard}>
                <Coffee size={28} color="var(--accent-tomato)" />
                <h4 className={styles.featureTitle}>In-house Ignite Cafe</h4>
                <p className={styles.featureDesc}>Protein shakes, pre-workout brews, cold-pressed juices & post-workout macro meals.</p>
              </div>
              <div className={styles.featureCard}>
                <ShieldCheck size={28} color="var(--accent-tomato)" />
                <h4 className={styles.featureTitle}>1-on-1 PT Suite</h4>
                <p className={styles.featureDesc}>Dedicated biomechanics-focused personal training with certified coaches.</p>
              </div>
              <div className={styles.featureCard}>
                <Users size={28} color="var(--accent-tomato)" />
                <h4 className={styles.featureTitle}>Group Classes</h4>
                <p className={styles.featureDesc}>Scheduled HIIT, functional fitness, and mobility classes throughout the day.</p>
              </div>
            </div>
          </div>

          {/* Cafe Spotlight */}
          <div className={styles.cafeSpotlight} data-aos="fade-up">
            <div className={styles.cafeSpotlightHeader}>
              <Coffee size={24} color="var(--accent-tomato)" />
              <h3 className={styles.cafeSpotlightTitle}>IGNITE CAFE — IN-HOUSE NUTRITION</h3>
            </div>
            <p className={styles.cafeSpotlightText}>
              Fuel your workouts with our exclusive in-house cafe. From pre-workout energy drinks to post-workout recovery meals, 
              Ignite Cafe serves macro-balanced nutrition crafted for athletes. Protein shakes, cold-pressed juices, healthy bowls, 
              and more — all available exclusively inside Ignite Prime.
            </p>
          </div>

          {/* CTA */}
          <div className={styles.ctaSection} data-aos="fade-up">
            <h2 className={styles.ctaTitle}>READY TO <span className={styles.accent}>JOIN</span>?</h2>
            <p className={styles.ctaText}>
              Start your fitness journey at Ignite Prime (Gandhi Nagar Branch). Connect with us directly on WhatsApp or call our desk.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href={`https://wa.me/91${PRIME_PHONE_1}?text=Hi%20Ignite%20Prime%20Dharwad%2C%20I%20want%20to%20enquire%20about%20membership.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Chat on WhatsApp</span>
              </a>
              <a href={`tel:${PRIME_PHONE_1}`} className="btn btn-outline">
                <span>Call {PRIME_CONTACTS_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

