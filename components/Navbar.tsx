'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, ChevronDown, Crown, Dumbbell } from 'lucide-react';
import { lenisRef } from '@/lib/lenisInstance';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Branches', href: '/branches' },
  { label: 'Concept', href: '/concept' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Programs', href: '/classes' },
  { label: 'Membership', href: '/membership' },
  {
    label: 'Trainers',
    href: '/trainers',
    children: [
      { label: 'Ignite Prime', href: '/trainers#prime-trainers', Icon: Crown },
      { label: 'Ignite Fitness', href: '/trainers#fitness-trainers', Icon: Dumbbell },
    ],
  },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');

  const isActive = (href: string) => pathname === href;

  const scrollToBranch = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { offset: -96, duration: 1.1 });
    } else {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 96, behavior: 'smooth' });
    }
  };

  const handleBranchClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);
    const [path, hash] = href.split('#');
    if (pathname === path && hash) {
      e.preventDefault();
      window.history.replaceState(null, '', href);
      setActiveHash(`#${hash}`);
      scrollToBranch(hash);
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (pathname === '/') {
      e.preventDefault();
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname]);

  // Close the mobile menu with Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} id="navbar">
      <div className={styles.container}>
        {/* Logo */}
        <Link
          href="/"
          className={styles.logo}
          aria-label="IGNITE FITNESS Home"
          onClick={handleLogoClick}
        >
          <div className={styles.logoImgWrap}>
            <Image
              src="/ignite_welcome_logo.png"
              alt="IGNITE FITNESS Logo"
              width={70}
              height={44}
              style={{ width: 'auto', height: '44px', objectFit: 'contain' }}
              className={styles.logoImg}
              priority
            />
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoGiga}>IGNITE</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.href} className={link.children ? styles.hasDropdown : undefined}>
              <Link
                href={link.href}
                className={`${styles.link} ${isActive(link.href) ? styles.linkActive : ''}`}
                aria-current={isActive(link.href) ? 'page' : undefined}
                aria-haspopup={link.children ? 'true' : undefined}
              >
                {link.label}
              </Link>
              {link.children && <ChevronDown className={styles.chevron} size={12} />}

              {link.children && (
                <div className={styles.dropdown}>
                  <span className={styles.dropdownTitle}>Our Trainers</span>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={`${styles.dropdownLink} ${activeHash === child.href.split('#')[1] ? styles.dropdownLinkActive : ''}`}
                      onClick={(e) => handleBranchClick(e, child.href)}
                    >
                      <child.Icon
                        size={15}
                        className={`${styles.dropdownIcon} ${child.label === 'Ignite Prime' ? styles.primeIcon : ''}`}
                      />
                      <span>{child.label}</span>
                      <ArrowUpRight size={13} className={styles.dropdownArrow} />
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link href="/branches" className={`btn btn-primary ${styles.cta}`} id="nav-join-btn">
          <span>Join Now</span>
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Hamburger toggle */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X size={26} color="var(--accent-tomato)" /> : <Menu size={26} color="#FFFFFF" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`} id="mobile-menu">
        <ul className={styles.mobileLinks}>
          {navLinks.map((link) => (
            <li key={link.href} className={link.children ? styles.mobileParent : undefined}>
              <Link
                href={link.href}
                className={`${styles.mobileLink} ${isActive(link.href) ? styles.mobileLinkActive : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
              {link.children && (
                <div className={styles.mobileSubLinks}>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={`${styles.mobileSubLink} ${activeHash === child.href.split('#')[1] ? styles.mobileSubLinkActive : ''}`}
                      onClick={(e) => handleBranchClick(e, child.href)}
                    >
                      <child.Icon size={13} />
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
          <li>
            <Link href="/branches" className={`btn btn-primary ${styles.mobileCta}`} onClick={() => setMenuOpen(false)}>
              <span>Join Now</span>
              <ArrowUpRight size={16} />
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
