export default function Header({ isSidebarOpen, onToggleSidebar }) {
  return (
    <header className="header">
      <div className="header-brand">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isSidebarOpen}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isSidebarOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        <div className="brand-icon" aria-hidden="true">DF</div>
        <span className="brand-title">DataFlow Dashboard</span>
      </div>

      <div className="header-actions">
        <button type="button" className="header-icon-btn" aria-label="Notifications">
          <span className="notification-badge" aria-hidden="true" />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>

        <div className="header-divider" aria-hidden="true" />

        <button type="button" className="user-profile-btn" aria-label="User account settings">
          <div className="user-avatar" aria-hidden="true">MZA</div>
          <div className="user-meta">
            <span className="user-name">Muhammad Zain Awan</span>
            <span className="user-role">Frontend Developer Intern</span>
          </div>
          <svg className="profile-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </header>
  );
}