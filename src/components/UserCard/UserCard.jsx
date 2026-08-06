import Icons from '../Icons/Icons.jsx';
import './UserCard.css';

/**
 * UserCard - Displays user data fetched from JSONPlaceholder API.
 * Shows name, email, phone, company, website.
 *
 * @param {Object} props
 * @param {Object} props.user - User object from JSONPlaceholder
 */
function UserCard({ user }) {
  const { name, email, phone, company, website, id } = user;

  // Generate initials for avatar
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  // Generate a consistent gradient color based on user id
  const GRADIENTS = [
    'linear-gradient(135deg, #FF7A00, #FF4500)',
    'linear-gradient(135deg, #667EEA, #764BA2)',
    'linear-gradient(135deg, #11998E, #38EF7D)',
    'linear-gradient(135deg, #F093FB, #F5576C)',
    'linear-gradient(135deg, #4FACFE, #00F2FE)',
    'linear-gradient(135deg, #FA709A, #FEE140)',
    'linear-gradient(135deg, #A18CD1, #FBC2EB)',
    'linear-gradient(135deg, #FBC2EB, #A6C1EE)',
    'linear-gradient(135deg, #FDDB92, #D1FDFF)',
    'linear-gradient(135deg, #A1C4FD, #C2E9FB)',
  ];
  const gradient = GRADIENTS[(id - 1) % GRADIENTS.length];

  return (
    <article className="user-card" id={`user-card-${id}`}>
      {/* Header */}
      <div className="user-card__header">
        <div
          className="user-card__avatar"
          style={{ background: gradient }}
          aria-label={`${name} avatar`}
        >
          {initials}
        </div>
        <div className="user-card__identity">
          <h3 className="user-card__name">{name}</h3>
          <span className="user-card__id">User #{String(id).padStart(3, '0')}</span>
        </div>
        <div className="user-card__badge">
          <span className="user-card__badge-dot" />
          Active
        </div>
      </div>

      {/* Divider */}
      <hr className="user-card__divider" />

      {/* Details */}
      <ul className="user-card__details">
        <li className="user-card__detail">
          <span className="user-card__detail-icon" aria-hidden="true"><Icons.Mail size={16} /></span>
          <a href={`mailto:${email}`} className="user-card__detail-value user-card__email">
            {email.toLowerCase()}
          </a>
        </li>
        <li className="user-card__detail">
          <span className="user-card__detail-icon" aria-hidden="true"><Icons.Phone size={16} /></span>
          <a href={`tel:${phone}`} className="user-card__detail-value">
            {phone}
          </a>
        </li>
        <li className="user-card__detail">
          <span className="user-card__detail-icon" aria-hidden="true"><Icons.Building size={16} /></span>
          <span className="user-card__detail-value">{company.name}</span>
        </li>
        <li className="user-card__detail">
          <span className="user-card__detail-icon" aria-hidden="true"><Icons.Globe size={16} /></span>
          <a
            href={`https://${website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="user-card__detail-value user-card__website"
          >
            {website}
          </a>
        </li>
      </ul>

      {/* Footer */}
      <div className="user-card__footer">
        <a
          href={`mailto:${email}`}
          className="user-card__contact-btn"
          id={`user-contact-btn-${id}`}
        >
          Contact
        </a>
        <span className="user-card__company-catch">
          "{company.catchPhrase}"
        </span>
      </div>
    </article>
  );
}

export default UserCard;
