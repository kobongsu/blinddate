import React, { useState } from 'react';
import './Profile.css';

const MaleProfile = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    height: '',
    occupation: '',
    education: '',
    location: '',
    hobby: '',
    smoking: '',
    drinking: '',
    religion: '',
    idealType: '',
    photo: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        photo: file
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 프로필 데이터 준비
    const profileData = {
      ...formData,
      id: Date.now().toString(),
      gender: 'male',
      createdAt: new Date().toISOString(),
      photo: formData.photo ? URL.createObjectURL(formData.photo) : null
    };
    
    // 기존 프로필들 가져오기
    const existingProfiles = JSON.parse(localStorage.getItem('profiles') || '[]');
    
    // 새 프로필 추가
    const updatedProfiles = [...existingProfiles, profileData];
    
    // localStorage에 저장
    localStorage.setItem('profiles', JSON.stringify(updatedProfiles));
    
    console.log('남성 프로필 데이터:', profileData);
    alert('프로필이 성공적으로 등록되었습니다! ');
    
    // 폼 초기화
    setFormData({
      name: '',
      age: '',
      height: '',
      occupation: '',
      education: '',
      location: '',
      hobby: '',
      smoking: '',
      drinking: '',
      religion: '',
      idealType: '',
      photo: null
    });
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1 className="profile-title">남성 프로필 등록 👨</h1>
          <p className="profile-subtitle">당신의 매력을 어필해보세요!</p>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="card">
            <h2 className="form-section-title">기본 정보</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">이름 *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="실명을 입력해주세요"
                />
              </div>
              <div className="form-group">
                <label htmlFor="age">나이 *</label>
                <select
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                >
                  <option value="">나이를 선택하세요</option>
                  {Array.from({ length: 43 }, (_, i) => i + 18).map(age => (
                    <option key={age} value={age}>{age}세</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="height">키 *</label>
              <select
                id="height"
                name="height"
                value={formData.height}
                onChange={handleChange}
                required
              >
                <option value="">키를 선택하세요</option>
                {Array.from({ length: 51 }, (_, i) => i + 150).map(height => (
                  <option key={height} value={height}>{height}cm</option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="occupation">직업 *</label>
                <input
                  type="text"
                  id="occupation"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  required
                  placeholder="예: 소프트웨어 엔지니어"
                />
              </div>
              <div className="form-group">
                <label htmlFor="education">학력 *</label>
                <select
                  id="education"
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  required
                >
                  <option value="">학력을 선택하세요</option>
                  <option value="고등학교 졸업">고등학교 졸업</option>
                  <option value="전문대 졸업">전문대 졸업</option>
                  <option value="대학교 졸업">대학교 졸업</option>
                  <option value="대학원 졸업">대학원 졸업</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="location">거주지역 *</label>
              <select
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              >
                <option value="">지역을 선택하세요</option>
                <option value="서울">서울</option>
                <option value="부산">부산</option>
                <option value="대구">대구</option>
                <option value="인천">인천</option>
                <option value="광주">광주</option>
                <option value="대전">대전</option>
                <option value="울산">울산</option>
                <option value="경기">경기</option>
                <option value="강원">강원</option>
                <option value="충북">충북</option>
                <option value="충남">충남</option>
                <option value="전북">전북</option>
                <option value="전남">전남</option>
                <option value="경북">경북</option>
                <option value="경남">경남</option>
                <option value="제주">제주</option>
              </select>
            </div>
          </div>

          <div className="card">
            <h2 className="form-section-title">추가 정보</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="smoking">흡연</label>
                <select
                  id="smoking"
                  name="smoking"
                  value={formData.smoking}
                  onChange={handleChange}
                >
                  <option value="">선택하세요</option>
                  <option value="비흡연">비흡연</option>
                  <option value="가끔 흡연">가끔 흡연</option>
                  <option value="흡연">흡연</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="drinking">음주</label>
                <select
                  id="drinking"
                  name="drinking"
                  value={formData.drinking}
                  onChange={handleChange}
                >
                  <option value="">선택하세요</option>
                  <option value="금주">금주</option>
                  <option value="가끔 음주">가끔 음주</option>
                  <option value="사교적 음주">사교적 음주</option>
                  <option value="자주 음주">자주 음주</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="religion">종교</label>
              <select
                id="religion"
                name="religion"
                value={formData.religion}
                onChange={handleChange}
              >
                <option value="">선택하세요</option>
                <option value="무종교">무종교</option>
                <option value="기독교">기독교</option>
                <option value="천주교">천주교</option>
                <option value="불교">불교</option>
                <option value="기타">기타</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="hobby">취미 및 관심사</label>
              <input
                type="text"
                id="hobby"
                name="hobby"
                value={formData.hobby}
                onChange={handleChange}
                placeholder="예: 영화감상, 독서, 운동, 여행"
              />
            </div>
          </div>

          <div className="card">
            <h2 className="form-section-title">프로필 사진</h2>
            <div className="form-group">
              <label htmlFor="photo">사진 업로드</label>
              <div className="photo-upload-container">
                <input
                  type="file"
                  id="photo"
                  name="photo"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="photo-input"
                />
                <div className="photo-preview">
                  {formData.photo ? (
                    <img
                      src={URL.createObjectURL(formData.photo)}
                      alt="프로필 미리보기"
                      className="preview-image"
                    />
                  ) : (
                    <div className="photo-placeholder">
                      <div className="photo-icon">📷</div>
                      <p>사진을 선택해주세요</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="form-section-title">이상형</h2>
            <div className="form-group">
              <label htmlFor="idealType">이상형</label>
              <textarea
                id="idealType"
                name="idealType"
                value={formData.idealType}
                onChange={handleChange}
                rows="4"
                placeholder="어떤 분과 만나고 싶으신지 자유롭게 작성해주세요 (최대 500자)"
                maxLength="500"
              />
              <div className="char-count">
                {formData.idealType.length}/500
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-submit">
              프로필 등록하기 
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MaleProfile;
