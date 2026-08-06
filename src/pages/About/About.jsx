import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import TeamCard from '../../components/TeamCard/TeamCard.jsx';
import Icons from '../../components/Icons/Icons.jsx';
import './About.css';

/* ── Data ── */
const TEAM_MEMBERS = [
  {
    name: 'Alex Turner',
    role: 'Chief Executive Officer',
    department: 'Leadership',
    bio: 'Visionary leader with 15+ years building transformative tech companies. Previously scaled three startups to successful exits.',
    gradient: 'linear-gradient(135deg, #FF7A00, #FF4500)',
  },
  {
    name: 'Priya Sharma',
    role: 'Chief Technology Officer',
    department: 'Engineering',
    bio: 'MIT graduate and AI researcher. Led engineering teams at Google and Stripe before joining TechNova to architect our core platform.',
    gradient: 'linear-gradient(135deg, #667EEA, #764BA2)',
  },
  {
    name: 'James Whitfield',
    role: 'Head of Design',
    department: 'Design & UX',
    bio: 'Award-winning designer who has shipped products used by 50M+ people. Former Design Lead at Figma and Airbnb.',
    gradient: 'linear-gradient(135deg, #11998E, #38EF7D)',
  },
  {
    name: 'Sophia Lee',
    role: 'VP of Product',
    department: 'Product',
    bio: 'Product strategist specializing in AI-first applications. Raised $40M+ across her product portfolio at Series A and B.',
    gradient: 'linear-gradient(135deg, #FA709A, #FEE140)',
  },
];

const TIMELINE = [
  {
    year: '2015',
    title: 'Founded in Silicon Valley',
    desc: 'TechNova was born in a garage with 3 engineers and a mission to democratize enterprise technology.',
  },
  {
    year: '2017',
    title: 'First $10M ARR',
    desc: 'Crossed $10M in annual recurring revenue. Expanded team to 50 people across 3 countries.',
  },
  {
    year: '2019',
    title: 'Series B Funding',
    desc: 'Raised $45M in Series B from Sequoia and Andreessen Horowitz. Launched our AI product suite.',
  },
  {
    year: '2021',
    title: 'Global Expansion',
    desc: 'Opened offices in London, Singapore, and Dubai. Reached 200+ enterprise clients worldwide.',
  },
  {
    year: '2023',
    title: '500+ Clients & Counting',
    desc: 'Surpassed 500 enterprise clients, 1200+ successful projects, and $100M+ in total revenue.',
  },
];

const CORE_VALUES = [
  { icon: <Icons.Zap size={32} />, title: 'Innovation First', desc: 'We push boundaries and embrace emerging technologies to stay ahead.' },
  { icon: <Icons.Handshake size={32} />, title: 'Client Obsession', desc: 'Your success is our success. We\'re partners, not vendors.' },
  { icon: <Icons.Sparkle size={32} />, title: 'Relentless Quality', desc: 'We craft every pixel and every line of code with pride and precision.' },
  { icon: <Icons.Globe size={32} />, title: 'Global Mindset', desc: 'Diverse teams, inclusive culture, global impact at local scale.' },
  { icon: <Icons.ShieldCheck size={32} />, title: 'Trust & Transparency', desc: 'Open communication, honest timelines, and zero surprises.' },
  { icon: <Icons.Leaf size={32} />, title: 'Sustainable Growth', desc: 'Building for the long term — for our clients, our team, and the planet.' },
];

const STATS = [
  { value: '1,200+', label: 'Projects Completed' },
  { value: '500+', label: 'Happy Clients' },
  { value: '10+', label: 'Years Experience' },
  { value: '48', label: 'Industry Awards' },
];

/**
 * About page - Company story, mission/vision/values, timeline, team.
 */
function About() {
  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-page">
      {/* ══════════ HERO BANNER ══════════ */}
      <section className="about-hero">
        <div className="about-hero__bg" aria-hidden="true">
          <div className="about-hero__orb" />
        </div>
        <div className="container about-hero__content">
          <span className="section-badge"><Icons.Building size={14} /> About TechNova</span>
          <h1 className="about-hero__heading">
            Building the Future,
            <br />
            <span className="text-gradient">One Innovation at a Time</span>
          </h1>
          <p className="about-hero__desc">
            Since 2015, TechNova Solutions has been at the forefront of digital transformation — 
            helping businesses of all sizes harness the power of technology to compete, grow, and thrive.
          </p>
          <div className="about-hero__actions">
            <Link to="/contact" className="btn btn-primary" id="about-cta-btn">Work With Us</Link>
            <Link to="/services" className="btn btn-outline" id="about-services-btn">Our Services</Link>
          </div>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section className="about-stats">
        <div className="container about-stats__grid">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="about-stat reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <span className="about-stat__value">{stat.value}</span>
              <span className="about-stat__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ MISSION & VISION ══════════ */}
      <section className="section about-mission">
        <div className="container about-mission__grid">
          <div className="about-mv-card reveal" id="mission-card">
            <div className="about-mv-card__icon"><Icons.Target size={48} /></div>
            <h2 className="about-mv-card__title">Our Mission</h2>
            <p className="about-mv-card__desc">
              To empower businesses worldwide with technology solutions that are not just functional, 
              but transformative — enabling our clients to lead in their industries through innovation, 
              agility, and excellence.
            </p>
          </div>
          <div className="about-mv-card about-mv-card--vision reveal reveal-delay-2" id="vision-card">
            <div className="about-mv-card__icon"><Icons.Telescope size={48} /></div>
            <h2 className="about-mv-card__title">Our Vision</h2>
            <p className="about-mv-card__desc">
              To be the world's most trusted technology partner — recognized for our ability to 
              solve the hardest problems with elegance, speed, and a human-centered approach that 
              creates lasting positive impact.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════ CORE VALUES ══════════ */}
      <section className="section about-values">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge"><Icons.Diamond size={14} /> What We Stand For</span>
            <h2 className="section-title">
              Our Core <span className="text-gradient">Values</span>
            </h2>
          </div>
          <div className="about-values__grid">
            {CORE_VALUES.map((value, i) => (
              <div key={value.title} className="about-value-item reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                <span className="about-value-item__icon">{value.icon}</span>
                <h3 className="about-value-item__title">{value.title}</h3>
                <p className="about-value-item__desc">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ TIMELINE ══════════ */}
      <section className="section about-timeline">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge"><Icons.Calendar size={14} /> Our Journey</span>
            <h2 className="section-title">
              From Garage to <span className="text-gradient">Global</span>
            </h2>
          </div>
          <div className="about-timeline__track">
            {TIMELINE.map((item, i) => (
              <div
                key={item.year}
                className={`about-timeline__item reveal ${i % 2 === 0 ? 'about-timeline__item--left' : 'about-timeline__item--right'}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
                id={`timeline-${i}`}
              >
                <div className="about-timeline__card">
                  <span className="about-timeline__year">{item.year}</span>
                  <h3 className="about-timeline__title">{item.title}</h3>
                  <p className="about-timeline__desc">{item.desc}</p>
                </div>
                <div className="about-timeline__dot" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ TEAM ══════════ */}
      <section className="section about-team">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge"><Icons.Users size={14} /> Meet the Team</span>
            <h2 className="section-title">
              The People Behind <span className="text-gradient">TechNova</span>
            </h2>
            <p className="section-subtitle">
              World-class engineers, designers, and product leaders united by 
              a passion for solving complex problems beautifully.
            </p>
          </div>
          <div className="about-team__grid">
            {TEAM_MEMBERS.map((member, i) => (
              <TeamCard key={member.name} {...member} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
