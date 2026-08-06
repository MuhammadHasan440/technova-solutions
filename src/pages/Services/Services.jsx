import { useState, useEffect } from 'react';
import ServiceCard from '../../components/ServiceCard/ServiceCard.jsx';
import Icons from '../../components/Icons/Icons.jsx';
import './Services.css';

/* ── Services Data ── */
const ALL_SERVICES = [
  {
    id: 1,
    icon: <Icons.Web size={32} />,
    title: 'Web Development',
    category: 'Development',
    description: 'Crafting blazing-fast, pixel-perfect web applications using React, Next.js, Vue.js, and TypeScript for maximum performance and exceptional user experience.',
    color: '#FF7A00',
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    id: 2,
    icon: <Icons.Mobile size={32} />,
    title: 'Mobile App Development',
    category: 'Development',
    description: 'Building cross-platform iOS & Android apps with React Native and Flutter. Native performance, beautiful UI, seamless user flows.',
    color: '#667EEA',
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
  },
  {
    id: 3,
    icon: <Icons.AI size={32} />,
    title: 'AI & Machine Learning',
    category: 'AI',
    description: 'Integrating GPT-4, custom ML models, and intelligent automation to transform business processes and generate actionable insights from your data.',
    color: '#11998E',
    tags: ['GPT-4', 'TensorFlow', 'Computer Vision'],
  },
  {
    id: 4,
    icon: <Icons.Cloud size={32} />,
    title: 'Cloud Architecture',
    category: 'Infrastructure',
    description: 'Architecting resilient, auto-scaling cloud infrastructure on AWS, Azure, and GCP with CI/CD pipelines and infrastructure-as-code best practices.',
    color: '#4FACFE',
    tags: ['AWS', 'Azure', 'GCP', 'Terraform'],
  },
  {
    id: 5,
    icon: <Icons.Design size={32} />,
    title: 'UI/UX Design',
    category: 'Design',
    description: 'Creating award-winning user experiences through deep user research, iterative prototyping, accessibility-first design, and A/B-tested conversion funnels.',
    color: '#FA709A',
    tags: ['Figma', 'Prototyping', 'A/B Testing'],
  },
  {
    id: 6,
    icon: <Icons.Security size={32} />,
    title: 'Cybersecurity',
    category: 'Security',
    description: 'Protecting your digital assets with penetration testing, security audits, zero-trust architecture, and real-time threat monitoring and incident response.',
    color: '#F093FB',
    tags: ['Penetration Testing', 'SOC 2', 'Zero Trust'],
  },
  {
    id: 7,
    icon: <Icons.Data size={32} />,
    title: 'Data Analytics',
    category: 'AI',
    description: 'Turning raw data into competitive advantage with advanced analytics dashboards, predictive models, real-time reporting, and business intelligence platforms.',
    color: '#FBC2EB',
    tags: ['Power BI', 'Python', 'SQL'],
  },
  {
    id: 8,
    icon: <Icons.DevOps size={32} />,
    title: 'DevOps & Automation',
    category: 'Infrastructure',
    description: 'Accelerating your delivery pipeline with Docker, Kubernetes, CI/CD automation, monitoring, and site reliability engineering best practices.',
    color: '#A1C4FD',
    tags: ['Docker', 'Kubernetes', 'GitHub Actions'],
  },
];

const CATEGORIES = ['All', 'Development', 'AI', 'Infrastructure', 'Design', 'Security'];

/**
 * Services page - Filterable grid of 8 service cards.
 * Includes category filter tabs and search input.
 */
function Services() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.08 }
    );

    // We must query after every render that changes the list
    // so new cards get observed and receive the .visible class
    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, [activeCategory, searchQuery]);

  // Filter logic
  const filteredServices = ALL_SERVICES.filter(service => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="services-page">
      {/* ── Hero ── */}
      <section className="services-hero">
        <div className="services-hero__bg" aria-hidden="true" />
        <div className="container services-hero__content">
          <span className="section-badge"><Icons.Zap size={14} /> What We Do</span>
          <h1 className="services-hero__heading">
            Premium Technology
            <br />
            <span className="text-gradient">Services & Solutions</span>
          </h1>
          <p className="services-hero__desc">
            From idea to launch and beyond — we provide end-to-end technology services
            tailored to your business goals and engineered for scale.
          </p>
        </div>
      </section>

      {/* ── Filter Controls ── */}
      <section className="services-controls section-sm">
        <div className="container">
          <div className="services-controls__inner">
            {/* Category Filter */}
            <div className="services-filter" role="group" aria-label="Filter by category">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`services-filter__btn ${activeCategory === cat ? 'services-filter__btn--active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                  id={`filter-btn-${cat.toLowerCase()}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="services-search">
              <span className="services-search__icon" aria-hidden="true"><Icons.Search size={16} /></span>
              <input
                type="search"
                placeholder="Search services..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="services-search__input"
                aria-label="Search services"
                id="services-search-input"
              />
              {searchQuery && (
                <button
                  className="services-search__clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Results count */}
          <p className="services-results-count">
            Showing {filteredServices.length} of {ALL_SERVICES.length} services
            {activeCategory !== 'All' && ` in "${activeCategory}"`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="section services-grid-section" style={{ paddingTop: 40 }}>
        <div className="container">
          {filteredServices.length > 0 ? (
            <div className="services-grid">
              {filteredServices.map((service, i) => (
                <div key={service.id} className="services-grid__item">
                  <ServiceCard {...service} index={i} tags={service.tags} />
                </div>
              ))}
            </div>
          ) : (
            <div className="services-empty">
              <span className="services-empty__icon"><Icons.Search size={48} /></span>
              <h3>No services found</h3>
              <p>Try adjusting your search or filter to find what you're looking for.</p>
              <button
                className="btn btn-primary"
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                id="services-reset-btn"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="services-cta section">
        <div className="container services-cta__inner reveal">
          <div className="services-cta__text">
            <h2 className="services-cta__heading">
              Don't See What You Need?
            </h2>
            <p className="services-cta__desc">
              We tackle custom technology challenges every day. 
              Tell us your vision and we'll engineer the solution.
            </p>
          </div>
          <a href="/contact" className="btn btn-primary services-cta__btn" id="services-custom-cta">
            Discuss Custom Solution
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Services;
