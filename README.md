# 유채민 프론트엔드 포트폴리오

유채민의 개인 포트폴리오입니다. 협업용 업무 관리 서비스 Taskify와 체험 예약 서비스 DayHOP에서 맡은 역할과 개선 과정을 소개합니다.

**기술 스택** · Next.js (App Router), TypeScript, Tailwind CSS, Motion

## 로컬 실행

Node.js 24와 npm을 기준으로 프로젝트 루트에서 실행합니다.

```sh
npm ci
npm run dev
```

브라우저에서 [localhost:3000](http://localhost:3000)을 엽니다.

## 검증

```sh
npm run lint
npm run typecheck
npm run build
npm test
```

Playwright 테스트는 빌드 결과와 설치된 Chrome을 사용합니다. Edge를 사용하려면 `BROWSER_CHANNEL`을 `msedge`로 설정합니다.

## 콘텐츠 수정

- [프로필과 프로젝트 데이터](src/data/projects.ts)
- [메인 페이지](src/app/page.tsx)
- [프로젝트 상세 페이지](src/app/projects/%5Bslug%5D/page.tsx)

배포 시 공유 링크의 기준 주소를 직접 지정하려면 빌드 환경 변수 `SITE_URL`에 전체 사이트 주소를 설정합니다.
