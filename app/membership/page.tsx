import type { Metadata } from 'next';
import styles from './page.module.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Membership & Personal Training Pricing — IGNITE FITNESS Gym Dharwad',
  description: 'Explore Ignite Fitness & Ignite Prime official membership plans and personal training packages in Dharwad.',
};

const generalPlans = [
  {
    id: 'daypass',
    name: 'Day Pass',
    price: '₹250',
    regFee: 'No Reg Fee',
    period: 'single day access',
    popular: false,
    desc: 'Walk in and train for a full day. No registration needed — valid at all Ignite branches.',
    features: [
      'Full gym & strength zone access',
      'Cardio suite access',
      'Valid at all Ignite branches',
      'No registration required',
    ],
    cta: 'Get Day Pass',
  },
  {
    id: 'monthly',
    name: '1-Month',
    price: '₹2,500',
    regFee: '₹500 Reg Fee',
    period: 'general membership',
    popular: false,
    desc: 'Flexible 1-month pass for trial training and short-term workouts.',
    features: [
      'Full gym & strength zone access',
      'Cardio suite access',
      'Lockers & shower facilities',
      'General trainer guidance',
      'Initial fitness assessment',
    ],
    cta: 'Get Monthly Pass',
  },
  {
    id: 'quarterly',
    name: '3-Month',
    price: '₹6,500',
    regFee: '₹500 Reg Fee',
    period: '90-day pass',
    popular: false,
    desc: 'Structured 90-day conditioning for body weight targets.',
    features: [
      'Full access to all workout zones',
      'CrossFit functional arena access',
      'Lockers & shower facilities',
      'Posture & bio-assessment',
      'Basic nutrition consultation',
    ],
    cta: 'Start 3-Month Plan',
  },
  {
    id: 'biannual',
    name: '6-Month',
    price: '₹8,500',
    regFee: '₹500 Reg Fee',
    period: 'half yearly',
    popular: true,
    saving: 'Best Value',
    desc: 'Our most recommended plan for steady physical transformation.',
    features: [
      'Unlimited access to all workout zones',
      'CrossFit & functional arena access',
      '1-on-1 personal training orientation',
      'Customized diet & nutrition plan',
      'Periodic progress assessment',
      'Locker & shower facilities',
    ],
    cta: 'Join 6-Month Plan',
  },
  {
    id: 'annual',
    name: '12-Month',
    price: '₹14,500',
    regFee: '₹500 Reg Fee',
    period: 'annual pass',
    popular: false,
    saving: 'Max Savings',
    desc: 'Maximum savings & priority trainer scheduling for 1 full year.',
    features: [
      'Unlimited 365-day access to all branches',
      'Full CrossFit & functional arena access',
      'Dedicated personal training sessions',
      'Complete personalized nutrition plans',
      'Quarterly bio-mechanical checkups',
      'VIP locker & locker assignment',
    ],
    cta: 'Join 12-Month Plan',
  },
];

const ptIndividualPlans = [
  { duration: '1 Month', fee: '₹8,000', regFee: '₹500 Reg Fee' },
  { duration: '3 Months', fee: '₹19,500', regFee: '₹500 Reg Fee' },
];

const ptGroupPlans = [
  { duration: '1 Month', fee: '₹7,000', perPerson: 'per person', regFee: '₹500 Reg Fee' },
  { duration: '3 Months', fee: '₹16,500', perPerson: 'per person', regFee: '₹500 Reg Fee' },
];

const faqs = [
  {
    q: 'Where is Ignite Fitness located in Dharwad?',
    a: 'We have 3 branches in Dharwad: 1) IGNITE FITNESS (3rd Floor above Signature Saloon, SP ONYX Building, Near NTTF Bus Stop), 2) Ignite Prime (4th Floor, Business Center, Gandhinagar), and 3) Ignite Elite (Opening Soon).',
  },
  {
    q: 'What are the contact numbers for Ignite Prime (Gandhinagar)?',
    a: 'You can reach Ignite Prime desk directly at +91 76765 02365 or via WhatsApp at +91 81979 17330.',
  },
  {
    q: 'Are personal trainers certified?',
    a: 'Yes! All personal trainers at Ignite Fitness are certified fitness professionals trained in movement biomechanics, form correction, and custom workout programming.',
  },
  {
    q: 'What are the gym operating hours?',
    a: 'Monday through Saturday: 6:00 AM to 11:00 PM across all branches. Sunday hours at Ignite Prime (Gandhinagar) are 7:00 AM to 11:00 AM.',
  },
];

export default function MembershipPage() {
  return (
    <main>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent} data-aos="fade-up">
          <p className="label">Membership & Personal Training</p>
          <h1 className={styles.heroTitle}>
            CHOOSE YOUR<br />
            <span className={styles.accent}>PATH</span>.
          </h1>
          <p className={styles.heroSub}>
            Official membership plans and dedicated personal training packages for Ignite Prime & Ignite Fitness Dharwad.
          </p>
        </div>
      </section>

      {/* General Membership Grid */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }} data-aos="fade-up">
            <p className="label">General Gym Membership</p>
            <h2 className="display-md" style={{ marginTop: 8 }}>
              GENERAL <span style={{ color: 'var(--accent-tomato)' }}>MEMBERSHIP</span>
            </h2>
            <p className="body-md" style={{ marginTop: 8, color: 'var(--text-muted)' }}>
              Registration fee of ₹500 applies to all package types.
            </p>
          </div>

          <div className={styles.pricingGrid}>
            {generalPlans.map((plan, i) => (
              <div
                key={plan.id}
                className={`${styles.card} ${plan.popular ? styles.popular : ''} card-press`}
                data-aos={plan.popular ? 'flip-up' : 'zoom-in'}
                data-aos-delay={i * 150}
              >
                {plan.popular && (
                  <div className={styles.popularBadge}>Most Popular</div>
                )}

                <div className={styles.cardTop}>
                  <h3 className={styles.planName}>{plan.name}</h3>
                  {plan.saving && (
                    <span className={styles.saving}>{plan.saving}</span>
                  )}
                </div>

                <div className={styles.priceRow}>
                  <span className={styles.price}>{plan.price}</span>
                  <span className={styles.regBadge}>+ {plan.regFee}</span>
                </div>

                <p className={styles.planDesc}>{plan.desc}</p>

                <ul className={styles.features}>
                  {plan.features.map((f) => (
                    <li key={f} className={styles.feature}>
                      <span className={styles.check}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} ${styles.cta}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Training Section */}
      <section className={`section ${styles.ptSection}`}>
        <div className="container">
          <div className={styles.ptHeader} data-aos="fade-up">
            <p className="label">1-on-1 & Small Group Coaching</p>
            <h2 className="display-md" style={{ marginTop: 8 }}>
              PERSONAL <span style={{ color: 'var(--accent-tomato)' }}>TRAINING</span>
            </h2>
            <p className="body-md" style={{ marginTop: 8, color: 'var(--text-muted)' }}>
              Accelerate your results with dedicated bio-mechanics certified coaching.
            </p>
          </div>

          <div className={styles.ptGrid}>
            {/* Individual Card */}
            <div className={`${styles.ptCard} card-press`} data-aos="zoom-in" data-aos-delay="100">
              <div className={styles.ptCardTitle}>
                <span>Individual 1-on-1 PT</span>
                <span className={styles.ptCardBadge}>Dedicated Coach</span>
              </div>
              <p className={styles.ptCardDesc}>
                1-on-1 personalized attention, customized workout regime, posture correction, and diet planning.
              </p>
              <div className={styles.ptRatesList}>
                {ptIndividualPlans.map((plan, idx) => (
                  <div key={idx} className={styles.ptRateRow}>
                    <div>
                      <div className={styles.ptDuration}>{plan.duration}</div>
                      <div className={styles.ptNote}>+ {plan.regFee}</div>
                    </div>
                    <div className={styles.ptPrice}>{plan.fee}</div>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn btn-primary" style={{ marginTop: 'auto', justifyContent: 'center' }}>
                Book Individual PT
              </Link>
            </div>

            {/* Group of 2 Card */}
            <div className={`${styles.ptCard} card-press`} data-aos="zoom-in" data-aos-delay="200">
              <div className={styles.ptCardTitle}>
                <span>Group of 2 PT</span>
                <span className={styles.ptCardBadge}>Partner Pass</span>
              </div>
              <p className={styles.ptCardDesc}>
                Train with a gym partner or buddy with full certified trainer supervision at a discounted per-person rate.
              </p>
              <div className={styles.ptRatesList}>
                {ptGroupPlans.map((plan, idx) => (
                  <div key={idx} className={styles.ptRateRow}>
                    <div>
                      <div className={styles.ptDuration}>{plan.duration}</div>
                      <div className={styles.ptNote}>+ {plan.regFee} ({plan.perPerson})</div>
                    </div>
                    <div className={styles.ptPrice}>
                      {plan.fee} <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>/ person</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn btn-outline" style={{ marginTop: 'auto', justifyContent: 'center' }}>
                Book Group of 2 PT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className={`section section--dark ${styles.faqSection}`}>
        <div className="container">
          <div className={styles.faqHeader}>
            <p className="label" data-aos="fade-up">Frequently Asked Questions</p>
            <div className="gold-line" style={{ marginTop: 16 }} data-aos="fade-up" data-aos-delay="100" />
            <h2 className="display-md" style={{ marginTop: 8 }} data-aos="fade-up" data-aos-delay="200">
              GOT <span style={{ color: 'var(--accent-tomato)' }}>QUESTIONS?</span>
            </h2>
          </div>

          <div className={styles.faqGrid}>
            {faqs.map((faq, i) => (
              <div key={i} className={`${styles.faqCard} card-press`} data-aos="fade-up" data-aos-delay={i * 100}>
                <h3 className={styles.faqQuestion}>{faq.q}</h3>
                <p className={styles.faqAnswer}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

