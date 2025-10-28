import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
           프로필 작성
        </Link>
        <div className="nav-links">
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
          >
            홈
          </Link>
          <Link 
            to="/male-profile" 
            className={location.pathname === '/male-profile' ? 'nav-link active' : 'nav-link'}
          >
            남성 프로필
          </Link>
          <Link 
            to="/female-profile" 
            className={location.pathname === '/female-profile' ? 'nav-link active' : 'nav-link'}
          >
            여성 프로필
          </Link>
          <Link 
            to="/profiles" 
            className={location.pathname === '/profiles' ? 'nav-link active' : 'nav-link'}
          >
            프로필 조회
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
