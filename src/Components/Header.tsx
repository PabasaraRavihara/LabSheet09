import React from 'react';

const Header: React.FC = () => {
  return (
    <nav className="navbar navbar-light bg-light mb-4 shadow-sm">
      <div className="container justify-content-center">
        <span className="navbar-brand mb-0 h1 header-logo">
          🌿 Mini Plant Manager
        </span>
      </div>
    </nav>
  );
};

export default Header;