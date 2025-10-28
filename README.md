# 소개팅 사이트 💕

React를 사용하여 구축된 모던한 소개팅 웹 애플리케이션입니다.

## 주요 기능

- 🏠 **메인 홈페이지**: 매력적인 랜딩 페이지
- 👨 **남성 프로필 등록**: 상세한 개인정보 및 자기소개 작성
- 👩 **여성 프로필 등록**: 매력적인 프로필 작성 기능
- 📱 **반응형 디자인**: 모바일과 데스크톱 모두 지원
- 🎨 **모던 UI/UX**: 아름답고 직관적인 사용자 인터페이스

## 기술 스택

- **Frontend**: React 18
- **Routing**: React Router DOM 6
- **Styling**: CSS3 (Grid, Flexbox, Animations)
- **Build Tool**: Create React App

## 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm start
```

애플리케이션이 [http://localhost:3000](http://localhost:3000)에서 실행됩니다.

### 3. 빌드 (배포용)
```bash
npm run build
```

## 프로젝트 구조

```
src/
├── components/
│   ├── HomePage.js          # 메인 홈페이지
│   ├── HomePage.css
│   ├── MaleProfile.js       # 남성 프로필 등록
│   ├── FemaleProfile.js     # 여성 프로필 등록
│   ├── Profile.css          # 프로필 공통 스타일
│   ├── Navigation.js        # 네비게이션 바
│   └── Navigation.css
├── App.js                   # 메인 앱 컴포넌트
├── App.css                  # 글로벌 스타일
├── index.js                 # 엔트리 포인트
└── index.css                # 기본 스타일
```

## 페이지 구성

### 메인 페이지 (/)
- 소개팅 사이트 소개
- 서비스 특징 및 통계
- 프로필 등록 링크

### 남성 프로필 (/male-profile)
- 기본 정보 (이름, 나이, 키, 몸무게, 직업, 학력, 거주지역)
- 추가 정보 (흡연, 음주, 종교, 연봉, 취미)
- 자기소개 및 이상형

### 여성 프로필 (/female-profile)
- 기본 정보 (이름, 나이, 키, 체형, 직업, 학력, 거주지역)
- 라이프스타일 (흡연, 음주, 종교, 취미)
- 자기소개 및 이상형

## 주요 특징

- **반응형 디자인**: 모든 디바이스에서 최적화된 UI
- **그라데이션 디자인**: 현대적이고 아름다운 색상 조합
- **애니메이션 효과**: 부드러운 hover 효과 및 트랜지션
- **폼 검증**: 실시간 입력 검증 및 피드백
- **접근성**: 키보드 네비게이션 및 스크린 리더 지원

## 브라우저 지원

- Chrome (최신 버전)
- Firefox (최신 버전)
- Safari (최신 버전)
- Edge (최신 버전)

---

❤️ Made with Love for Finding Love
