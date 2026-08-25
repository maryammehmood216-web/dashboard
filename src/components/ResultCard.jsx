import React from 'react';

function ResultCard({ user }) {
  const { name, email, phone, company, address } = user;

  const getInitials = (str) => {
    if (!str) return 'U';
    const parts = str.trim().split(' ');
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <article className="result-card">
      <div className="result-card-top">
        <div className="result-profile">
          <div className="result-avatar" aria-hidden="true">
            {getInitials(name)}
          </div>
          <div className="result-name-block">
            <h3 className="result-card-title">{name}</h3>
            <span className="result-email">{email}</span>
          </div>
        </div>
        <span className="result-badge">Active</span>
      </div>

      <div className="result-card-body">
        <div className="field-grid-row">
          <div className="result-field">
            <span className="field-label">Company</span>
            <span className="field-value" title={company?.name || 'N/A'}>
              {company?.name || 'N/A'}
            </span>
          </div>
          <div className="result-field">
            <span className="field-label">City</span>
            <span className="field-value" title={address?.city || 'N/A'}>
              {address?.city || 'N/A'}
            </span>
          </div>
        </div>

        <div className="result-field">
          <span className="field-label">Phone Contact</span>
          <span className="field-value field-value-flex">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {phone}
          </span>
        </div>
      </div>
    </article>
  );
}

export default React.memo(ResultCard);