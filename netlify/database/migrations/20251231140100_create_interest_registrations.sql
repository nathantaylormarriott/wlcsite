CREATE TABLE interest_registrations (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  postcode TEXT NOT NULL,
  reason TEXT NOT NULL,
  submitted_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX interest_registrations_submitted_at_idx ON interest_registrations (submitted_at DESC);