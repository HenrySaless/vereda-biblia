-- Vereda — Bíblia em contexto
-- Schema SQL de referência para Supabase / PostgreSQL

create table if not exists vereda_questions (
  id text primary key,
  slug text not null unique,
  question text not null,
  context text not null default '',
  author_name text not null default 'Anônimo',
  tags jsonb not null default '[]'::jsonb,
  references_list jsonb not null default '[]'::jsonb,
  upvotes integer not null default 0 check (upvotes >= 0),
  stance_agree integer not null default 0 check (stance_agree >= 0),
  stance_partial integer not null default 0 check (stance_partial >= 0),
  stance_disagree integer not null default 0 check (stance_disagree >= 0),
  promoted boolean not null default false,
  promoted_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_vereda_questions_promoted_upvotes
  on vereda_questions (promoted, upvotes desc, created_at desc);

create index if not exists idx_vereda_questions_slug
  on vereda_questions (slug);

create table if not exists vereda_stances (
  id text primary key,
  question_id text not null references vereda_questions(id) on delete cascade,
  stance text not null check (stance in ('agree', 'partial', 'disagree')),
  explanation text,
  author_name text not null default 'Anônimo',
  created_at timestamptz not null default now()
);

create index if not exists idx_vereda_stances_question_created
  on vereda_stances (question_id, created_at asc);

create table if not exists vereda_upvotes (
  id bigserial primary key,
  question_id text not null references vereda_questions(id) on delete cascade,
  voter_id text not null,
  created_at timestamptz not null default now(),
  constraint vereda_upvotes_question_voter_unique unique (question_id, voter_id)
);

create index if not exists idx_vereda_upvotes_question_voter
  on vereda_upvotes (question_id, voter_id);

create table if not exists vereda_highlights (
  id text primary key,
  reader_id text not null default 'shared',
  version text not null check (version in ('NVI', 'NAA', 'NAC', 'KJA')),
  book text not null,
  chapter integer not null check (chapter > 0),
  verse integer not null check (verse > 0),
  scope text not null check (scope in ('verse', 'word')),
  color text not null check (color in ('gold', 'sage', 'clay')),
  word_index integer,
  word_text text,
  created_at timestamptz not null default now()
);

create index if not exists idx_vereda_highlights_lookup
  on vereda_highlights (reader_id, version, book, chapter, verse);
