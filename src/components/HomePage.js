import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      <div className="container">
        <div className="simple-hero">
          <div className="welcome-section">
            <h1 className="simple-title">
              소개팅 프로필 작성
            </h1>
            <p className="simple-subtitle">
              프로필을 작성해보세요
            </p>
            
            <div className="profile-options">
              <Link to="/male-profile" className="profile-card male">
                <div className="card-icon">👨</div>
                <h3>남성 프로필</h3>
                <p>남성 프로필 작성하기</p>
              </Link>
              
              <Link to="/female-profile" className="profile-card female">
                <div className="card-icon">👩</div>
                <h3>여성 프로필</h3>
                <p>여성 프로필 작성하기</p>
              </Link>
            </div>

            <div className="view-profiles-section">
              <Link to="/profiles" className="view-profiles-btn">
                📋 저장된 프로필 보기
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
