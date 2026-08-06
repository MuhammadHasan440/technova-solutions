import { useState, useEffect } from 'react';
import UserCard from '../../components/UserCard/UserCard.jsx';
import Icons from '../../components/Icons/Icons.jsx';
import './Users.css';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Users page - Fetches users from JSONPlaceholder API.
 * Features:
 * - useEffect + fetch() API call
 * - Loading spinner
 * - Error handling with retry
 * - Search/filter by name, email, company
 * - Responsive card grid
 */
function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  // Fetch users from API
  useEffect(() => {
    let isMounted = true;

    const fetchUsers = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        if (isMounted) {
          setUsers(data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to fetch users. Please try again.');
          setLoading(false);
          console.error('❌ Fetch error:', err);
        }
      }
    };

    fetchUsers();

    return () => { isMounted = false; };
  }, [retryCount]);

  // Filter users based on search query
  const filteredUsers = users.filter(user => {
    const q = searchQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(q) ||
      user.email.toLowerCase().includes(q) ||
      user.company.name.toLowerCase().includes(q) ||
      user.username.toLowerCase().includes(q)
    );
  });

  const handleRetry = () => setRetryCount(prev => prev + 1);

  return (
    <div className="users-page">
      {/* ── Hero ── */}
      <section className="users-hero">
        <div className="container users-hero__content">
          <span className="section-badge"><Icons.Users size={14} /> Our Network</span>
          <h1 className="users-hero__heading">
            Meet Our <span className="text-gradient">Global Users</span>
          </h1>
          <p className="users-hero__desc">
            A diverse network of innovators, entrepreneurs, and technologists
            from around the world powering their businesses with TechNova.
          </p>
        </div>
      </section>

      {/* ── Controls ── */}
      {!loading && !error && users.length > 0 && (
        <section className="users-controls">
          <div className="container users-controls__inner">
            <div className="users-search">
              <span className="users-search__icon" aria-hidden="true"><Icons.Search size={16} /></span>
              <input
                type="search"
                placeholder="Search by name, email, or company..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="users-search__input"
                aria-label="Search users"
                id="users-search-input"
              />
              {searchQuery && (
                <button
                  className="users-search__clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
            <div className="users-stats">
              <span className="users-stats__count">
                <strong>{filteredUsers.length}</strong> of {users.length} users
              </span>
              {searchQuery && (
                <span className="users-stats__filter">
                  Matching "{searchQuery}"
                </span>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── Content ── */}
      <section className="section users-content">
        <div className="container">
          {/* Loading State */}
          {loading && (
            <div className="spinner-container" role="status" aria-live="polite">
              <div className="spinner" aria-hidden="true" />
              <p>Loading users from API...</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="error-container" role="alert">
              <span className="error-icon"><Icons.Warning size={48} /></span>
              <h3>Failed to Load Users</h3>
              <p>{error}</p>
              <button
                className="btn btn-primary"
                onClick={handleRetry}
                id="retry-btn"
              >
                Try Again
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7a5 5 0 1 0 1.06-3.06M2 2v3h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          )}

          {/* Empty Search State */}
          {!loading && !error && filteredUsers.length === 0 && searchQuery && (
            <div className="users-empty" role="status">
              <span className="users-empty__icon"><Icons.Search size={48} /></span>
              <h3>No users found</h3>
              <p>No users match "{searchQuery}". Try a different search term.</p>
              <button
                className="btn btn-primary"
                onClick={() => setSearchQuery('')}
                id="clear-search-btn"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* Users Grid */}
          {!loading && !error && filteredUsers.length > 0 && (
            <div className="users-grid">
              {filteredUsers.map((user, i) => (
                <div
                  key={user.id}
                  style={{ animationDelay: `${i * 0.05}s`, animation: 'fadeInUp 0.4s ease both' }}
                >
                  <UserCard user={user} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Users;
