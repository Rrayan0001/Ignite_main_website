import Link from 'next/link';
import { CheckCircle2, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import styles from './MembershipSection.module.css';

const plans = [
  {
    id: 'daypass',
    name: 'Day Pass',
    price: '₹250',
    regFee: 'No Reg Fee',
    period: 'single day access',
    popular: false,
    desc: 'Walk in, train hard. Full access for one full day — valid at all branches.',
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
    desc: 'Perfect for short-term visitors & trial workouts.',
    features: [
      'Full gym & strength zone access',
      'Cardio suite access',
      'Lockers & shower facilities',
      'General trainer assistance',
      'Fitness assessment',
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
    desc: 'Structured 90-day conditioning and body goal target.',
    features: [
      'Full access to all workout zones',
      'CrossFit functional arena access',
      'Locker & shower facilities',
      'Initial posture & bio-assessment',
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
    desc: 'Our most recommended plan for steady transformations.',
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

export default function MembershipSection() {
  return (
    <section className={`section section--dark ${styles.section}`} id="membership">
      <div className="container">
        <div className={styles.header}>
          <p className="label" data-aos="fade-up">
            <ShieldCheck size={14} color="var(--accent-tomato)" />
            <span>Membership Options</span>
          </p>
          <div className="neon-line" style={{ marginTop: 16 }} data-aos="fade-up" data-aos-delay="100" />
          <h2 className="display-md" style={{ marginTop: 8, marginBottom: 16 }} data-aos="fade-up" data-aos-delay="200">
            YOUR <span style={{ color: 'var(--accent-tomato)' }}>MEMBERSHIP</span>.
          </h2>
          <p className="body-lg" style={{ maxWidth: 560 }} data-aos="fade-up" data-aos-delay="300">
            Choose the membership tier that fits your goals. Visit us at Malmaddi or Gandhi Nagar, Dharwad or call +91 81979 17330 / +91 76765 02365.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan, i) => (
            <div
              key={plan.id}
              className={`${styles.card} ${plan.popular ? styles.popular : ''} card-press`}
              id={`plan-${plan.id}`}
              data-aos={plan.popular ? 'flip-up' : 'zoom-in'}
              data-aos-delay={i * 150}
            >
              {plan.popular && (
                <div className={styles.popularBadge}>
                  <Sparkles size={12} />
                  <span>Most Popular</span>
                </div>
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
                    <CheckCircle2 size={16} className={styles.checkIcon} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} ${styles.cta}`}
                id={`plan-cta-${plan.id}`}
              >
                <span>{plan.cta}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        <div className={styles.footnote}>
          <p>Registration Fee of ₹500 applies to all new memberships. For Personal Training rates (Individual & Group of 2), view full details below.</p>
          <Link href="/membership" className={styles.footnoteLink} id="membership-full-link">
            View full membership details, PT packages & FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}

