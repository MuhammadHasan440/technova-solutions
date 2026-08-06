// Testimonial.jsx - Customer Testimonial Card
import './Testimonial.css';

/**
 * Testimonial - Displays a customer review with:
 * - Star rating
 * - Quote text
 * - Author avatar (initials-based)
 * - Author name, title, company
 *
 * @param {Object} props
 * @param {string} props.quote - Review text
 * @param {string} props.author - Customer name
 * @param {string} props.title - Job title
 * @param {string} props.company - Company name
 * @param {number} props.rating - Star rating (1-5)
 * @param {string} [props.gradient] - Avatar gradient
 * @param {number} [props.index] - For stagger animation
 */
function Testimonial({ quote, author, title, company, rating = 5, gradient, index = 0 }) {
  const initials = author
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <article
      className="testimonial reveal"
      style={{ transitionDelay: `${index * 0.15}s` }}
      id={`testimonial-${index}`}
    >
      {/* Quote Icon */}
      <div className="testimonial__quote-icon" aria-hidden="true">
        <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
          <path d="M0 24V14.4C0 10.56 1.07 7.2 3.2 4.32 5.33 1.44 8.27 0 12 0l1.6 2.4C10.8 3.04 9 4.48 7.6 6.72 6.27 8.96 5.6 11.44 5.6 14.16H12V24H0ZM20 24V14.4c0-3.84 1.07-7.2 3.2-10.08C25.33 1.44 28.27 0 32 0l1.6 2.4c-2.8.64-4.6 2.08-6 4.32-1.33 2.24-2 4.72-2 7.44H32V24H20Z" fill="currentColor" />
        </svg>
      </div>

      {/* Stars */}
      <div className="testimonial__stars" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className={`testimonial__star ${i < rating ? 'testimonial__star--filled' : ''}`}
            aria-hidden="true"
          >
            ★
          </span>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="testimonial__quote">
        "{quote}"
      </blockquote>

      {/* Author */}
      <footer className="testimonial__author">
        <div
          className="testimonial__avatar"
          style={{ background: gradient || 'linear-gradient(135deg, #FF7A00, #FF4500)' }}
          aria-hidden="true"
        >
          {initials}
        </div>
        <div className="testimonial__author-info">
          <cite className="testimonial__author-name">{author}</cite>
          <span className="testimonial__author-title">
            {title} · <strong>{company}</strong>
          </span>
        </div>
      </footer>
    </article>
  );
}

export default Testimonial;
