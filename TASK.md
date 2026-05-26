# TASK: Sad Phonebook 구현

## Phase 1. 프로젝트 초기 설정

- [ ] 1.1 Next.js 프로젝트 생성 (`npx create-next-app@latest`)
- [ ] 1.2 필요한 패키지 설치 (`@supabase/supabase-js`)
- [ ] 1.3 `.env.local` 파일 생성 및 Supabase 환경 변수 설정
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] 1.4 Supabase 클라이언트 초기화 파일 생성 (`lib/supabase.js`)

---

## Phase 2. Supabase 데이터베이스 설정

- [ ] 2.1 Supabase 프로젝트 생성
- [ ] 2.2 `contacts` 테이블 생성
  ```sql
  create table contacts (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    phone text not null,
    created_at timestamptz default now()
  );
  ```
- [ ] 2.3 Row Level Security(RLS) 정책 설정 (전체 공개 읽기/쓰기)

---

## Phase 3. API 구현 (Vercel Serverless Functions)

- [ ] 3.1 `GET /api/contacts` — 전체 연락처 조회
- [ ] 3.2 `POST /api/contacts` — 연락처 추가
- [ ] 3.3 `PUT /api/contacts/[id]` — 연락처 수정
- [ ] 3.4 `DELETE /api/contacts/[id]` — 연락처 삭제

---

## Phase 4. UI 구현

- [ ] 4.1 메인 페이지 레이아웃 구성 (`pages/index.js` 또는 `app/page.js`)
- [ ] 4.2 연락처 목록 컴포넌트 구현 (`ContactList`)
- [ ] 4.3 연락처 추가 폼 컴포넌트 구현 (`ContactForm`)
- [ ] 4.4 연락처 수정 기능 구현 (인라인 수정 또는 모달)
- [ ] 4.5 연락처 삭제 기능 구현 (삭제 확인 다이얼로그 포함)
- [ ] 4.6 반응형 스타일 적용 (Tailwind CSS 또는 CSS Modules)

---

## Phase 5. 연동 및 테스트

- [ ] 5.1 프론트엔드 ↔ API ↔ Supabase 연동 확인
- [ ] 5.2 CRUD 기능 전체 동작 테스트
- [ ] 5.3 모바일 레이아웃 확인

---

## Phase 6. 배포

- [ ] 6.1 GitHub 저장소 생성 및 코드 푸시
- [ ] 6.2 Vercel 프로젝트 연결 (GitHub 연동)
- [ ] 6.3 Vercel 환경 변수 설정 (Supabase URL, Anon Key)
- [ ] 6.4 배포 확인 및 동작 테스트

---

## 완료 기준

- 연락처 추가·수정·삭제가 정상 동작한다.
- Vercel 배포 URL에서 접근 가능하다.
- 모바일 브라우저에서 정상 표시된다.
