import { Link, useNavigate } from 'react-router-dom';
import Icons from '../../components/Icons/Icons.jsx';
import './NotFound.css';

/**
 * NotFound - 404 page displayed when a route doesn't match.
 * Features animated 404 illustration and navigation back home.
 */
function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      {/* Background */}
      <div className="not-found__bg" aria-hidden="true">
        <div className="not-found__orb not-found__orb--1" />
        <div className="not-found__orb not-found__orb--2" />
      </div>

      <div className="not-found__content">
        {/* 404 Graphic */}
        <div className="not-found__graphic" aria-hidden="true">
          <span className="not-found__num not-found__num--4 not-found__num--left">4</span>
          <div className="not-found__circle">
            <span className="not-found__emoji"><Icons.Search size={64} /></span>
          </div>
          <span className="not-found__num not-found__num--4 not-found__num--right">4</span>
        </div>

        {/* Text */}
        <div className="not-found__text">
          <h1 className="not-found__heading">Page Not Found</h1>
          <p className="not-found__desc">
            Oops! The page you're looking for seems to have wandered off into the digital void. 
            Let's get you back on track.
          </p>
        </div>

        {/* Actions */}
        <div className="not-found__actions">
          <Link to="/" className="btn btn-primary not-found__btn" id="not-found-home-btn">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L2 8h2v6h4v-4h4v4h4V8h2L8 2z" fill="currentColor"/>
            </svg>
            Go Back Home
          </Link>
          <button
            className="btn btn-outline not-found__btn"
            onClick={() => navigate(-1)}
            id="not-found-back-btn"
          >
            ← Go Back
          </button>
        </div>

        {/* Helpful Links */}
        <div className="not-found__links">
          <p className="not-found__links-label">Or try one of these pages:</p>
          <div className="not-found__links-grid">
            {[
              { to: '/about', label: 'About Us', icon: <Icons.Building size={24} /> },
              { to: '/services', label: 'Services', icon: <Icons.Zap size={24} /> },
              { to: '/contact', label: 'Contact', icon: <Icons.Mail size={24} /> },
              { to: '/users', label: 'Users', icon: <Icons.Users size={24} /> },
            ].map(link => (
              <Link key={link.to} to={link.to} className="not-found__link-item" id={`not-found-link-${link.label.toLowerCase()}`}>
                <span>{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
