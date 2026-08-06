// Home.jsx - Main Landing Page
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../components/Hero/Hero.jsx';
import ServiceCard from '../../components/ServiceCard/ServiceCard.jsx';
import FeatureCard from '../../components/FeatureCard/FeatureCard.jsx';
import Testimonial from '../../components/Testimonial/Testimonial.jsx';
import Icons from '../../components/Icons/Icons.jsx';
import './Home.css';

/* ── Data ── */
const SERVICES = [
  {
    icon: <Icons.Web size={32} />,
    title: 'Web Development',
    description: 'Crafting blazing-fast, pixel-perfect web applications with modern frameworks like React, Next.js, and Vue.js for maximum performance and UX.',
    color: '#FF7A00',
  },
  {
    icon: <Icons.Mobile size={32} />,
    title: 'Mobile Apps',
    description: 'Building cross-platform iOS & Android apps with React Native and Flutter that deliver native-like performance and beautiful interfaces.',
    color: '#667EEA',
  },
  {
    icon: <Icons.AI size={32} />,
    title: 'AI Solutions',
    description: 'Integrating cutting-edge machine learning and AI models to automate processes, generate insights, and create intelligent user experiences.',
    color: '#11998E',
  },
  {
    icon: <Icons.Cloud size={32} />,
    title: 'Cloud Services',
    description: 'Architecting scalable, resilient cloud infrastructure on AWS, Azure, and GCP with CI/CD pipelines, auto-scaling, and zero-downtime deployments.',
    color: '#4FACFE',
  },
  {
    icon: <Icons.Design size={32} />,
    title: 'UI/UX Design',
    description: 'Designing award-winning user interfaces with meticulous attention to detail, accessibility, and conversion-focused UX research and prototyping.',
    color: '#FA709A',
  },
  {
    icon: <Icons.Security size={32} />,
    title: 'Cybersecurity',
    description: 'Protecting your digital assets with enterprise-grade security audits, penetration testing, and real-time threat monitoring systems.',
    color: '#F093FB',
  },
];

const FEATURES = [
  {
    icon: <Icons.Rocket size={32} />,
    title: 'Lightning Fast Delivery',
    description: 'Our agile-driven process ensures rapid development cycles without compromising quality. From MVP to full release in record time.',
  },
  {
    icon: <Icons.Trophy size={32} />,
    title: 'Award-Winning Quality',
    description: 'We\'ve won 48+ industry awards for excellence in design, engineering, and innovation. Our work speaks for itself.',
  },
  {
    icon: <Icons.Support size={32} />,
    title: '24/7 Expert Support',
    description: 'Dedicated support engineers available around the clock. Average response time under 2 hours for critical issues.',
  },
  {
    icon: <Icons.Chart size={32} />,
    title: 'Data-Driven Approach',
    description: 'Every decision is backed by analytics and real user data. We measure what matters and optimize continuously.',
  },
];

const TESTIMONIALS = [
  {
    quote: "TechNova completely transformed our digital presence. The team delivered an exceptional web platform that increased our conversion rate by 340%. Truly world-class engineering.",
    author: 'Sarah Johnson',
    title: 'CEO',
    company: 'Nexus Ventures',
    rating: 5,
    gradient: 'linear-gradient(135deg, #FF7A00, #FF4500)',
  },
  {
    quote: "The AI integration TechNova built for our supply chain reduced operational costs by $2.4M in the first year. Their expertise in machine learning is unmatched.",
    author: 'Marcus Chen',
    title: 'CTO',
    company: 'GlobalOps Inc',
    rating: 5,
    gradient: 'linear-gradient(135deg, #667EEA, #764BA2)',
  },
  {
    quote: "From design to deployment, every detail was handled with precision and care. Our app launched to 5-star reviews and 50k downloads in the first month.",
    author: 'Amelia Rodriguez',
    title: 'Product Director',
    company: 'LaunchPad',
    rating: 5,
    gradient: 'linear-gradient(135deg, #11998E, #38EF7D)',
  },
];

const TECHNOLOGIES = [
  { name: 'React', icon: <Icons.ReactTech size={40} /> },
  { name: 'Node.js', icon: <Icons.Node size={40} /> },
  { name: 'Python', icon: <Icons.Python size={40} /> },
  { name: 'AWS', icon: <Icons.Cloud size={40} /> },
  { name: 'TypeScript', icon: <Icons.TypeScript size={40} /> },
  { name: 'GraphQL', icon: <Icons.GraphQL size={40} /> },
  { name: 'Docker', icon: <Icons.Docker size={40} /> },
  { name: 'Kubernetes', icon: <Icons.Kubernetes size={40} /> },
  { name: 'TensorFlow', icon: <Icons.Brain size={40} /> },
  { name: 'MongoDB', icon: <Icons.Database size={40} /> },
  { name: 'PostgreSQL', icon: <Icons.Database size={40} /> },
  { name: 'Redis', icon: <Icons.Redis size={40} /> },
];

/**
 * Home page - Full landing experience with hero, services, features,
 * testimonials, and technology stack sections.
 */
function Home() {
  const revealRef = useRef(null);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <Hero />

      {/* ══════════ SERVICES SECTION ══════════ */}
      <section className="section home-services" id="services-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge"><Icons.Zap size={14} /> What We Do</span>
            <h2 className="section-title">
              Our Core <span className="text-gradient">Services</span>
            </h2>
            <p className="section-subtitle">
              From concept to deployment, we deliver end-to-end technology solutions
              that drive measurable business impact for companies of all sizes.
            </p>
          </div>

          <div className="home-services__grid">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>

          <div className="home-services__cta reveal">
            <Link to="/services" className="btn btn-primary" id="view-all-services-btn">
              View All Services
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ WHY CHOOSE US ══════════ */}
      <section className="section home-features" id="features-section">
        <div className="container">
          <div className="home-features__layout">
            {/* Left: Header */}
            <div className="home-features__header reveal">
              <span className="section-badge"><Icons.Sparkle size={14} /> Why TechNova</span>
              <h2 className="section-title" style={{ textAlign: 'left', margin: 0 }}>
                Why Leading Companies
                <br />
                <span className="text-gradient">Choose Us</span>
              </h2>
              <p className="section-subtitle" style={{ textAlign: 'left', margin: 0 }}>
                We combine deep technical expertise with a relentless focus on
                delivering outcomes that matter—on time and on budget.
              </p>
              <Link to="/about" className="btn btn-primary" style={{ width: 'fit-content' }}>
                Our Story
              </Link>
            </div>

            {/* Right: Cards */}
            <div className="home-features__grid">
              {FEATURES.map((feature, i) => (
                <FeatureCard key={feature.title} {...feature} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ TESTIMONIALS ══════════ */}
      <section className="section home-testimonials" id="testimonials-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge"><Icons.Star size={14} filled /> Client Love</span>
            <h2 className="section-title">
              What Our Clients <span className="text-gradient">Say</span>
            </h2>
            <p className="section-subtitle">
              Don't take our word for it — hear directly from the innovators
              and leaders who've partnered with TechNova Solutions.
            </p>
          </div>

          <div className="home-testimonials__grid">
            {TESTIMONIALS.map((t, i) => (
              <Testimonial key={t.author} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ TECHNOLOGY STACK ══════════ */}
      <section className="section home-tech" id="tech-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge"><Icons.Workflow size={14} /> Our Stack</span>
            <h2 className="section-title">
              Latest <span className="text-gradient">Technologies</span>
            </h2>
            <p className="section-subtitle">
              We stay at the cutting edge — using the best tools and frameworks
              that the modern technology ecosystem has to offer.
            </p>
          </div>

          <div className="home-tech__grid">
            {TECHNOLOGIES.map((tech, i) => (
              <div key={tech.name} className="home-tech__item reveal" style={{ transitionDelay: `${i * 0.05}s` }}>
                <span className="home-tech__icon">{tech.icon}</span>
                <span className="home-tech__name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA BANNER ══════════ */}
      <section className="home-cta" id="cta-section">
        <div className="container home-cta__inner reveal">
          <div className="home-cta__content">
            <span className="section-badge" style={{ background: 'rgba(255,255,255,0.15)', borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
              <Icons.Rocket size={14} /> Ready to Launch?
            </span>
            <h2 className="home-cta__heading">
              Start Your Digital
              <br />
              Transformation Today
            </h2>
            <p className="home-cta__desc">
              Join 500+ companies that trust TechNova to power their
              most critical digital initiatives.
            </p>
          </div>
          <div className="home-cta__actions">
            <Link to="/contact" className="btn btn-ghost home-cta__btn" id="cta-contact-btn">
              Get Free Consultation
            </Link>
            <Link to="/services" className="btn home-cta__btn home-cta__btn--white" id="cta-services-btn">
              View Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
