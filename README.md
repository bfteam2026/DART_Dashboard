# DART 생명보험 재무제표 대시보드

국내 주요 생명보험사(삼성생명, 한화생명, 교보생명, 신한라이프)의 DART 공시 재무제표를 실시간으로 조회·검색·비교할 수 있는 웹 대시보드입니다.

## 프로젝트 구조

```
├── backend/
│   └── server.js            # Express API 서버 (port 3001)
├── DARTdashboard_UIup/      # React 프론트엔드 (Vite)
│   ├── src/
│   │   ├── App.jsx           # 메인 레이아웃 + 사이드바 + state 관리
│   │   ├── components/
│   │   │   ├── CompanyProfile.jsx  # 핵심 컴포넌트: 재무제표 조회/필터/CSV
│   │   │   ├── Profitability.jsx   # 수익성 분석 (미사용)
│   │   │   ├── Soundness.jsx       # 건전성 분석 (미사용)
│   │   │   └── DataExplorer.jsx    # 원천 데이터 탐색 (미사용)
│   │   └── index.css         # 디자인 토큰 + 전체 스타일
│   └── vite.config.js        # Vite 설정 + /api 프록시
└── package.json              # 루트: postinstall → build → start
```

## 아키텍처

### 백엔드 (backend/server.js)

```
HTTP 요청 → cors() + express.json()
  ├── /api/company_all   → DART API (fnlttSinglAcntAll.json) → 전체 재무제표
  ├── /api/dashboard     → 4개사 Promise.all → 주요계정 일괄 조회
  ├── /api/financials    → DART API (fnlttSinglAcnt.json) → 단일 주요계정
  ├── express.static     → dist/ (빌드된 React 앱 서빙)
  └── fallback           → /api/* 404 | 나머지 → index.html (SPA)
```

### 프론트엔드 (React)

```
main.jsx → App.jsx
  ├── state: activeTab (corp_code), globalSearch (검색어)
  ├── Sidebar: 보험사 4개 탭
  └── CompanyProfile (props: corpCode, corpName, globalSearch)
        ├── useEffect [corpCode, year, quarter] → axios.get(/api/company_all)
        ├── filter: globalSearch 텍스트 매칭 + statementType (BS/IS/CF/SCE)
        ├── sort: ord 기준 정렬
        ├── render: 테이블 (당기/전기/증감)
        └── export: CSV 다운로드
```

## 빠른 시작

### 사전 요구사항

- Node.js 18 이상 (https://nodejs.org)

### 설치 및 실행

```bash
git clone https://github.com/사용자명/저장소명.git
cd 저장소명
npm install        # backend + frontend 동시 설치
npm run build      # React 앱 빌드 (dist/ 생성)
npm start          # Express 서버 시작
```

브라우저에서 `http://localhost:3001` 접속

### 개발 모드 (Hot Reload)

터미널 2개를 열어 각각 실행합니다.

```bash
# 터미널 1: 백엔드
cd backend
node server.js

# 터미널 2: 프론트엔드
cd DARTdashboard_UIup
npm run dev
```

프론트엔드 `http://localhost:5173`에서 개발하면 Vite proxy가 `/api` 요청을 `localhost:3001`로 중계합니다.

## API 엔드포인트

| 엔드포인트 | 파라미터 | 설명 |
|---|---|---|
| `/api/company_all` | `corp_code`, `year`, `reprt_code`, `fs_div` | 전체 재무제표 (수백 건 계정) |
| `/api/dashboard` | `year` | 4개사 주요계정 일괄 조회 |
| `/api/financials` | `corp_code`, `bsns_year`, `reprt_code` | 단일 회사 주요계정 |

### 보고서 코드 (reprt_code)

| 코드 | 보고서 |
|---|---|
| 11013 | 1분기 보고서 |
| 11012 | 반기 보고서 |
| 11014 | 3분기 보고서 |
| 11011 | 사업보고서 (결산) |

### 보험사 코드 (corp_code)

| 회사 | 코드 |
|---|---|
| 삼성생명 | 00126256 |
| 한화생명 | 00113058 |
| 교보생명 | 00112882 |
| 신한라이프 | 00137517 |

## 기술 스택

- **프론트엔드**: React 19 + Vite 8 + Chart.js + Lucide Icons
- **백엔드**: Express 5 + Axios
- **데이터 소스**: OpenDART API (금융감독원 전자공시시스템)
- **스타일**: Noto Sans KR + Manrope (교보생명 CI 기반 커스텀 테마)

## 주요 기능

- 보험사별 전체 재무제표 조회 (개별/OFS 기준)
- 재무제표 종류별 필터 (재무상태표, 손익계산서, 현금흐름표, 자본변동표)
- 계정과목명 통합 검색
- 당기/전기 금액 비교 및 증감 표시
- CSV 내보내기
- 연도·분기 선택

## 참고사항

- DART API 키가 `server.js`에 하드코딩되어 있습니다. 프로덕션 배포 시 `.env` 파일로 분리하세요.
- DART API 일일 트래픽 제한이 있어 과도한 요청 시 오류가 발생할 수 있습니다.
- `frontend/` 폴더는 초기 버전이며, `DARTdashboard_UIup/`이 Vite proxy가 적용된 최신 버전입니다.
