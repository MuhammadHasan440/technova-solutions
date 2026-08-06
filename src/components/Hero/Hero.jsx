import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Icons from '../Icons/Icons.jsx';
import './Hero.css';
import HeroImage from "../../assets/new.jpg";

/**
 * Hero - Full-screen animated hero section with:
 * - Floating animated illustration
 * - Two CTA buttons
 * - Animated stats counter
 * - Background particles/gradient orbs
 */

const STATS = [
  { value: 500, suffix: '+', label: 'Happy Clients' },
  { value: 1200, suffix: '+', label: 'Projects Done' },
  { value: 150, suffix: '+', label: 'Developers' },
  { value: 48, suffix: '', label: 'Awards Won' },
];

function Hero() {
  const statsRef = useRef([]);
  const hasAnimated = useRef(false);

  // Animate counters when they come into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            animateCounters();
          }
        });
      },
      { threshold: 0.5 }
    );

    const statsSection = document.getElementById('hero-stats');
    if (statsSection) observer.observe(statsSection);

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    statsRef.current.forEach((el, i) => {
      if (!el) return;
      const target = STATS[i].value;
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current).toLocaleString() + STATS[i].suffix;
      }, 16);
    });
  };

  return (
    <section className="hero" id="hero">
      {/* Background Elements */}
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
        <div className="hero__grid-pattern" aria-hidden="true" />
      </div>

      <div className="container hero__container">
        {/* ── Left Content ── */}
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <Icons.Rocket size={16} /> Next-Gen Technology Solutions
          </div>
           <img
  src={HeroImage}
  alt="TechNova Hero"
  className="hero__image"
/>
          <h1 className="hero__heading">
            We Build the
            <br />
            <span className="hero__heading-gradient">Digital Future</span>
            <br />
            You Deserve
          </h1>

          <p className="hero__description">
            TechNova Solutions transforms your boldest ideas into powerful digital 
            products. From AI-driven applications to enterprise-grade software, 
            we deliver excellence at every pixel.
          </p>

          <div className="hero__cta">
            <Link to="/services" className="btn btn-primary hero__btn" id="hero-primary-cta">
              <span>Explore Services</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link to="/about" className="btn btn-outline hero__btn hero__btn--ghost" id="hero-secondary-cta">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M6.5 5.5L10.5 8 6.5 10.5" fill="currentColor"/>
              </svg>
              <span>Watch Demo</span>
            </Link>
          </div>

          <div className="hero__trusted">
            <span className="hero__trusted-text">Trusted by teams at</span>
            <div className="hero__trusted-logos">
              {['Google', 'Meta', 'Apple', 'Amazon', 'Microsoft'].map(brand => (
                <span key={brand} className="hero__trusted-brand">{brand}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right Illustration ── */}
        <div className="hero__visual">
          <div className="hero__illustration">
            {/* Main Card */}
            <div className="hero__card hero__card--main">
              <div className="hero__card-header">
                <div className="hero__card-dots">
                  <span /><span /><span />
                </div>
                <span className="hero__card-title">TechNova Dashboard</span>
              </div>
              <div className="hero__card-body">
                <div className="hero__chart">
                  {[65, 85, 45, 90, 70, 95, 60].map((h, i) => (
                    <div
                      key={i}
                      className="hero__bar"
                      style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                <div className="hero__metrics">
                  <div className="hero__metric">
                    <span className="hero__metric-value">↑ 24%</span>
                    <span className="hero__metric-label">Revenue</span>
                  </div>
                  <div className="hero__metric">
                    <span className="hero__metric-value">98.9%</span>
                    <span className="hero__metric-label">Uptime</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="hero__float-card hero__float-card--top">
              <span className="hero__float-icon"><Icons.CheckCircle size={24} /></span>
              <div>
                <div className="hero__float-title">Project Deployed</div>
                <div className="hero__float-sub">2 seconds ago</div>
              </div>
            </div>

            <div className="hero__float-card hero__float-card--bottom">
              <span className="hero__float-icon"><Icons.Zap size={24} /></span>
              <div>
                <div className="hero__float-title">Performance Score</div>
                <div className="hero__float-sub">99/100 Lighthouse</div>
              </div>
            </div>

            <div className="hero__float-card hero__float-card--left">
              <span className="hero__float-icon"><Icons.ShieldCheck size={24} /></span>
              <div>
                <div className="hero__float-title">SSL Secured</div>
                <div className="hero__float-sub">Enterprise Grade</div>
              </div>
            </div>

            {/* Tech Icons Orbit */}
            <div className="hero__orbit" aria-hidden="true">
              <div className="hero__orbit-ring">
                <span className="hero__orbit-icon" style={{ '--orbit-delay': '0s' }}><Icons.ReactTech size={18} /></span>
                <span className="hero__orbit-icon" style={{ '--orbit-delay': '-2s' }}><Icons.Python size={18} /></span>
                <span className="hero__orbit-icon" style={{ '--orbit-delay': '-4s' }}><Icons.Cloud size={18} /></span>
                <span className="hero__orbit-icon" style={{ '--orbit-delay': '-6s' }}><Icons.Brain size={18} /></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats Bar ── */}
      <div className="hero__stats" id="hero-stats">
        <div className="container hero__stats-inner">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="hero__stat">
              <span
                className="hero__stat-value"
                ref={el => (statsRef.current[i] = el)}
              >
                0{stat.suffix}
              </span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
