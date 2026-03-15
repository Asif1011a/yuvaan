import React from 'react';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  return (
    <header>
      <div className="logo">
        Intelli-Credit
        <span className="logo-badge">AI ENGINE</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div className="header-right">
          CORPORATE CREDIT APPRAISAL SYSTEM v2.1
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
