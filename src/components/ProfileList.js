import React, { useState, useEffect } from 'react';
import './ProfileList.css';

const ProfileList = () => {
  const [profiles, setProfiles] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = () => {
    const savedProfiles = localStorage.getItem('profiles');
    if (savedProfiles) {
      setProfiles(JSON.parse(savedProfiles));
    }
  };

  const deleteProfile = (id) => {
    if (window.confirm('정말로 이 프로필을 삭제하시겠습니까?')) {
      const updatedProfiles = profiles.filter(profile => profile.id !== id);
      setProfiles(updatedProfiles);
      localStorage.setItem('profiles', JSON.stringify(updatedProfiles));
      setSelectedProfile(null);
    }
  };

  const viewProfile = (profile) => {
    setSelectedProfile(profile);
  };

  const closeProfileView = () => {
    setSelectedProfile(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="profile-list-page">
      <div className="container">
        <div className="profile-list-header">
          <h1 className="profile-list-title">저장된 프로필 📋</h1>
          <p className="profile-list-subtitle">
            {profiles.length}개의 프로필이 저장되어 있습니다
          </p>
        </div>

        {profiles.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>저장된 프로필이 없습니다</h3>
            <p>프로필을 작성하면 여기에 표시됩니다</p>
          </div>
        ) : (
          <div className="profiles-grid">
            {profiles.map((profile) => (
              <div key={profile.id} className={`profile-card ${profile.gender}`}>
                <div className="profile-card-header">
                  <div className="profile-photo">
                    {profile.photo ? (
                      <img
                        src={profile.photo}
                        alt={`${profile.name}의 프로필`}
                        className="profile-image"
                      />
                    ) : (
                      <div className="no-photo">
                        {profile.gender === 'male' ? '👨' : '👩'}
                      </div>
                    )}
                  </div>
                  <div className="profile-info">
                    <h3 className="profile-name">{profile.name}</h3>
                    <p className="profile-basic">
                      {profile.age}세 · {profile.height}cm · {profile.location}
                    </p>
                    <p className="profile-job">{profile.occupation}</p>
                  </div>
                </div>

                <div className="profile-card-body">
                  {profile.hobby && (
                    <p className="profile-hobby">
                      <span className="label">취미:</span> {profile.hobby}
                    </p>
                  )}
                  <p className="profile-date">
                    등록일: {formatDate(profile.createdAt)}
                  </p>
                </div>

                <div className="profile-card-actions">
                  <button
                    onClick={() => viewProfile(profile)}
                    className="btn btn-view"
                  >
                    자세히 보기
                  </button>
                  <button
                    onClick={() => deleteProfile(profile.id)}
                    className="btn btn-delete"
                  >
                    삭제
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedProfile && (
          <div className="profile-modal">
            <div className="modal-backdrop" onClick={closeProfileView}></div>
            <div className="modal-content">
              <div className="modal-header">
                <h2>{selectedProfile.name}님의 프로필</h2>
                <button onClick={closeProfileView} className="close-btn">
                  ✕
                </button>
              </div>

              <div className="modal-body">
                <div className="profile-detail-photo">
                  {selectedProfile.photo ? (
                    <img
                      src={selectedProfile.photo}
                      alt={`${selectedProfile.name}의 프로필`}
                      className="detail-image"
                    />
                  ) : (
                    <div className="no-photo-large">
                      {selectedProfile.gender === 'male' ? '👨' : '👩'}
                    </div>
                  )}
                </div>

                <div className="profile-details">
                  <div className="detail-section">
                    <h3>기본 정보</h3>
                    <div className="detail-grid">
                      <div className="detail-item">
                        <span className="detail-label">이름:</span>
                        <span>{selectedProfile.name}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">나이:</span>
                        <span>{selectedProfile.age}세</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">키:</span>
                        <span>{selectedProfile.height}cm</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">직업:</span>
                        <span>{selectedProfile.occupation}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">학력:</span>
                        <span>{selectedProfile.education}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">거주지역:</span>
                        <span>{selectedProfile.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="detail-section">
                    <h3>라이프스타일</h3>
                    <div className="detail-grid">
                      {selectedProfile.smoking && (
                        <div className="detail-item">
                          <span className="detail-label">흡연:</span>
                          <span>{selectedProfile.smoking}</span>
                        </div>
                      )}
                      {selectedProfile.drinking && (
                        <div className="detail-item">
                          <span className="detail-label">음주:</span>
                          <span>{selectedProfile.drinking}</span>
                        </div>
                      )}
                      {selectedProfile.religion && (
                        <div className="detail-item">
                          <span className="detail-label">종교:</span>
                          <span>{selectedProfile.religion}</span>
                        </div>
                      )}
                      {selectedProfile.bodyType && (
                        <div className="detail-item">
                          <span className="detail-label">체형:</span>
                          <span>{selectedProfile.bodyType}</span>
                        </div>
                      )}
                      {selectedProfile.hobby && (
                        <div className="detail-item">
                          <span className="detail-label">취미:</span>
                          <span>{selectedProfile.hobby}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {selectedProfile.idealType && (
                    <div className="detail-section">
                      <h3>이상형</h3>
                      <p className="ideal-type-text">{selectedProfile.idealType}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileList;
