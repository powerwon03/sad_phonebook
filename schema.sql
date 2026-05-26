-- Supabase SQL: contacts 테이블 생성
-- Supabase 대시보드 > SQL Editor 에서 실행하세요.

create table contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  created_at timestamptz default now()
);

-- Row Level Security 활성화
alter table contacts enable row level security;

-- 인증 없이 전체 읽기/쓰기 허용
create policy "public_all" on contacts
  for all
  using (true)
  with check (true);
