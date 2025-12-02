-- Create profiles table
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  role text check (role in ('company', 'candidate')) not null,
  company_name text,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Policies for profiles
create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

create policy "Users can insert their own profile." on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on public.profiles
  for update using (auth.uid() = id);

-- Create jobs table
create table if not exists public.jobs (
  id uuid default gen_random_uuid() primary key,
  company_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text not null,
  skills text[] not null,
  experience_level text not null,
  salary_range text,
  location text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.jobs enable row level security;

-- Policies for jobs
create policy "Jobs are viewable by everyone." on public.jobs
  for select using (true);

create policy "Companies can insert their own jobs." on public.jobs
  for insert with check (auth.uid() = company_id);

create policy "Companies can update their own jobs." on public.jobs
  for update using (auth.uid() = company_id);

create policy "Companies can delete their own jobs." on public.jobs
  for delete using (auth.uid() = company_id);

-- Create applications table
create table if not exists public.applications (
  id uuid default gen_random_uuid() primary key,
  job_id uuid references public.jobs(id) on delete cascade not null,
  candidate_id uuid references public.profiles(id) on delete cascade not null,
  blind_resume_markdown text not null,
  extracted_skills text[],
  status text check (status in ('applied', 'shortlisted', 'rejected')) default 'applied' not null,
  revealed boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(job_id, candidate_id)
);

-- Enable RLS
alter table public.applications enable row level security;

-- Policies for applications
create policy "Companies can view applications for their jobs." on public.applications
  for select using (
    exists (
      select 1 from public.jobs
      where public.jobs.id = public.applications.job_id
      and public.jobs.company_id = auth.uid()
    )
  );

create policy "Candidates can view their own applications." on public.applications
  for select using (auth.uid() = candidate_id);

create policy "Candidates can insert their own applications." on public.applications
  for insert with check (auth.uid() = candidate_id);

-- Create blind_resumes table (if not exists, for the existing feature)
create table if not exists public.blind_resumes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  original_file_url text,
  blind_resume_markdown text,
  extracted_skills text[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.blind_resumes enable row level security;

create policy "Users can view their own blind resumes." on public.blind_resumes
  for select using (auth.uid() = user_id);

create policy "Users can insert their own blind resumes." on public.blind_resumes
  for insert with check (auth.uid() = user_id);

-- Add onboarding columns to profiles
alter table public.profiles 
add column if not exists onboarding_step integer default 0,
add column if not exists industry text,
add column if not exists company_size text,
add column if not exists location text,
add column if not exists logo_url text,
add column if not exists hiring_challenges text[],
-- Candidate specific columns
add column if not exists country text,
add column if not exists preferred_role text,
add column if not exists experience_level text,
add column if not exists job_categories text[],
add column if not exists job_alerts jsonb,
add column if not exists resume_url text,
add column if not exists blind_resume_url text,
add column if not exists blind_resume_markdown text,
add column if not exists skills text[];

-- Create candidate_notifications table
create table if not exists public.candidate_notifications (
  id uuid default gen_random_uuid() primary key,
  candidate_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text not null,
  type text check (type in ('shortlist', 'reveal', 'match', 'system')) not null,
  read boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.candidate_notifications enable row level security;

-- Policies
create policy "Candidates can view their own notifications." on public.candidate_notifications
  for select using (auth.uid() = candidate_id);

create policy "System can insert notifications." on public.candidate_notifications
  for insert with check (true); -- In real app, restrict this. For now, allow for testing/triggers.

-- Create assessments table
create table if not exists public.assessments (
  id uuid default gen_random_uuid() primary key,
  candidate_id uuid references public.profiles(id) on delete cascade not null,
  skill_name text not null,
  difficulty text not null,
  question text not null,
  user_answer text,
  score integer,
  feedback text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.assessments enable row level security;

-- Policies for assessments
create policy "Candidates can view their own assessments." on public.assessments
  for select using (auth.uid() = candidate_id);

create policy "Candidates can insert their own assessments." on public.assessments
  for insert with check (auth.uid() = candidate_id);

create policy "Candidates can update their own assessments." on public.assessments
  for update using (auth.uid() = candidate_id);

-- Add mandatory_skills to jobs table
alter table public.jobs add column if not exists mandatory_skills text[] default '{}';
