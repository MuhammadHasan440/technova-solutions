// ServiceCard.jsx - Reusable Service Card Component
import { Link } from 'react-router-dom';
import './ServiceCard.css';

/**
 * ServiceCard - Displays a single service with:
 * - Icon/image
 * - Title & description
 * - "Read More" button
 * - Hover animation (scale + shadow lift)
 *
 * @param {Object} props
 * @param {string} props.icon - Emoji icon for the service
 * @param {string} props.title - Service name
 * @param {string} props.description - Short description
 * @param {string} props.color - Accent color class or hex
 * @param {number} [props.index] - Index for staggered animation delay
 * @param {string[]} [props.tags] - Array of tags to display
 */
function ServiceCard({ icon, title, description, color = '#FF7A00', index = 0, tags = [] }) {
  return (
    <article
      className="service-card reveal"
      style={{ transitionDelay: `${index * 0.1}s` }}
      id={`service-card-${index}`}
    >
      {/* Hover gradient border */}
      <div className="service-card__glow" style={{ '--card-color': color }} />

      {/* Icon */}
      <div className="service-card__icon-wrap" style={{ '--card-color': color }}>
        <span className="service-card__icon" role="img" aria-label={title}>
          {icon}
        </span>
      </div>

      {/* Content */}
      <div className="service-card__body">
        <h3 className="service-card__title">{title}</h3>
        <p className="service-card__description">{description}</p>
        
        {tags && tags.length > 0 && (
          <div className="service-card__tags">
            {tags.map(tag => (
              <span key={tag} className="service-card__tag" style={{ color: color, borderColor: `${color}40`, background: `${color}10` }}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* CTA */}
      <Link
        to="/services"
        className="service-card__btn"
        id={`service-card-btn-${index}`}
        aria-label={`Read more about ${title}`}
      >
        <span>Read More</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Link>
    </article>
  );
}

export default ServiceCard;
