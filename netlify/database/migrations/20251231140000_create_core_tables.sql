CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL,
  created_at TIMESTAMP,
  password TEXT NOT NULL,
  name TEXT NOT NULL,
  profile_photo TEXT
);

CREATE TABLE module_submissions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  week_number INTEGER NOT NULL,
  leadership_growth JSONB,
  advocacy_project JSONB,
  journal_entry TEXT,
  submitted_at TIMESTAMP
);

CREATE TABLE participant_feedback (
  id SERIAL PRIMARY KEY,
  participant_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  facilitator_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  week_number INTEGER NOT NULL,
  feedback TEXT NOT NULL,
  submitted_at TIMESTAMP
);

CREATE TABLE facilitator_feedback_forms (
  id SERIAL PRIMARY KEY,
  facilitator_name TEXT NOT NULL,
  session_topic TEXT NOT NULL,
  session_date TEXT NOT NULL,
  location TEXT NOT NULL,
  session_duration TEXT NOT NULL,
  number_of_participants TEXT NOT NULL,
  form_data JSONB NOT NULL,
  submitted_at TIMESTAMP
);

CREATE TABLE facilitator_module_completions (
  id SERIAL PRIMARY KEY,
  facilitator_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  week_number INTEGER NOT NULL,
  completed_at TIMESTAMP
);