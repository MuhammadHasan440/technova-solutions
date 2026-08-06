// FeatureCard.jsx - "Why Choose Us" Feature Card
import './FeatureCard.css';

/**
 * FeatureCard - Displays a "Why Choose Us" feature with icon, title, description.
 * Used in the Home page features section.
 *
 * @param {Object} props
 * @param {string} props.icon - Emoji icon
 * @param {string} props.title - Feature title
 * @param {string} props.description - Feature description
 * @param {number} [props.index] - Index for staggered reveal animation
 */
function FeatureCard({ icon, title, description, index = 0 }) {
  return (
    <article
      className="feature-card reveal"
      style={{ transitionDelay: `${index * 0.12}s` }}
      id={`feature-card-${index}`}
    >
      <div className="feature-card__number" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </div>

      <div className="feature-card__icon-row">
        <div className="feature-card__icon-wrap">
          <span className="feature-card__icon" role="img" aria-label={title}>{icon}</span>
        </div>
        <div className="feature-card__check">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__description">{description}</p>

      {/* Progress bar decoration */}
      <div className="feature-card__bar">
        <div className="feature-card__bar-fill" style={{ width: `${75 + index * 5}%` }} />
      </div>
    </article>
  );
}

export default FeatureCard;
