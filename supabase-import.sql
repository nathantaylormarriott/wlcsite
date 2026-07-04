-- Saathi House WLC — Supabase Import
  -- Paste this entire file into Supabase SQL Editor and click Run

  -- Drop existing tables if any
  ALTER TABLE IF EXISTS ONLY public.participant_feedback DROP CONSTRAINT IF EXISTS participant_feedback_participant_id_users_id_fk;
  ALTER TABLE IF EXISTS ONLY public.participant_feedback DROP CONSTRAINT IF EXISTS participant_feedback_facilitator_id_users_id_fk;
  ALTER TABLE IF EXISTS ONLY public.module_submissions DROP CONSTRAINT IF EXISTS module_submissions_user_id_users_id_fk;
  ALTER TABLE IF EXISTS ONLY public.facilitator_module_completions DROP CONSTRAINT IF EXISTS facilitator_module_completions_facilitator_id_users_id_fk;
  ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS users_pkey;
  ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS users_email_unique;
  ALTER TABLE IF EXISTS ONLY public.participant_feedback DROP CONSTRAINT IF EXISTS participant_feedback_pkey;
  ALTER TABLE IF EXISTS ONLY public.module_submissions DROP CONSTRAINT IF EXISTS module_submissions_pkey;
  ALTER TABLE IF EXISTS ONLY public.facilitator_module_completions DROP CONSTRAINT IF EXISTS facilitator_module_completions_pkey;
  ALTER TABLE IF EXISTS ONLY public.facilitator_feedback_forms DROP CONSTRAINT IF EXISTS facilitator_feedback_forms_pkey;
  DROP TABLE IF EXISTS public.users CASCADE;
  DROP TABLE IF EXISTS public.participant_feedback CASCADE;
  DROP TABLE IF EXISTS public.module_submissions CASCADE;
  DROP TABLE IF EXISTS public.facilitator_module_completions CASCADE;
  DROP TABLE IF EXISTS public.facilitator_feedback_forms CASCADE;
  DROP SEQUENCE IF EXISTS public.users_id_seq CASCADE;
  DROP SEQUENCE IF EXISTS public.participant_feedback_id_seq CASCADE;
  DROP SEQUENCE IF EXISTS public.module_submissions_id_seq CASCADE;
  DROP SEQUENCE IF EXISTS public.facilitator_module_completions_id_seq CASCADE;
  DROP SEQUENCE IF EXISTS public.facilitator_feedback_forms_id_seq CASCADE;

  -- Create tables
  CREATE TABLE public.facilitator_feedback_forms (
      id integer NOT NULL,
      facilitator_name text NOT NULL,
      session_topic text NOT NULL,
      session_date text NOT NULL,
      location text NOT NULL,
      session_duration text NOT NULL,
      number_of_participants text NOT NULL,
      form_data jsonb NOT NULL,
      submitted_at timestamp without time zone DEFAULT now()
  );
  CREATE SEQUENCE public.facilitator_feedback_forms_id_seq AS integer START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
  ALTER SEQUENCE public.facilitator_feedback_forms_id_seq OWNED BY public.facilitator_feedback_forms.id;
  ALTER TABLE ONLY public.facilitator_feedback_forms ALTER COLUMN id SET DEFAULT nextval('public.facilitator_feedback_forms_id_seq'::regclass);

  CREATE TABLE public.facilitator_module_completions (
      id integer NOT NULL,
      facilitator_id integer NOT NULL,
      week_number integer NOT NULL,
      completed_at timestamp without time zone DEFAULT now()
  );
  CREATE SEQUENCE public.facilitator_module_completions_id_seq AS integer START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
  ALTER SEQUENCE public.facilitator_module_completions_id_seq OWNED BY public.facilitator_module_completions.id;
  ALTER TABLE ONLY public.facilitator_module_completions ALTER COLUMN id SET DEFAULT nextval('public.facilitator_module_completions_id_seq'::regclass);

  CREATE TABLE public.module_submissions (
      id integer NOT NULL,
      user_id integer NOT NULL,
      week_number integer NOT NULL,
      leadership_growth jsonb,
      advocacy_project jsonb,
      journal_entry text,
      submitted_at timestamp without time zone DEFAULT now()
  );
  CREATE SEQUENCE public.module_submissions_id_seq AS integer START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
  ALTER SEQUENCE public.module_submissions_id_seq OWNED BY public.module_submissions.id;
  ALTER TABLE ONLY public.module_submissions ALTER COLUMN id SET DEFAULT nextval('public.module_submissions_id_seq'::regclass);

  CREATE TABLE public.participant_feedback (
      id integer NOT NULL,
      participant_id integer NOT NULL,
      facilitator_id integer NOT NULL,
      week_number integer NOT NULL,
      feedback text NOT NULL,
      submitted_at timestamp without time zone DEFAULT now()
  );
  CREATE SEQUENCE public.participant_feedback_id_seq AS integer START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
  ALTER SEQUENCE public.participant_feedback_id_seq OWNED BY public.participant_feedback.id;
  ALTER TABLE ONLY public.participant_feedback ALTER COLUMN id SET DEFAULT nextval('public.participant_feedback_id_seq'::regclass);

  CREATE TABLE public.users (
      id integer NOT NULL,
      email text NOT NULL,
      role text DEFAULT 'participant'::text NOT NULL,
      created_at timestamp without time zone DEFAULT now(),
      password text NOT NULL,
      name text NOT NULL,
      profile_photo text
  );
  CREATE SEQUENCE public.users_id_seq AS integer START WITH 1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;
  ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;
  ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);

  -- Insert all 18 users
  INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('13', 'tution2018@gmail.com', 'participant', '2026-01-07 22:18:30.507662', '0455c93e94161131436361837f663373:def1ffc779513f5a2e3e0c95850b397435404242627ee7b65dc83861ad574291d03aa3c8a155898cf58d1b60d9a5b5006e83b36034fe0e2466aec8b1c864a551', 'Tugba Atilgan Saglam', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('14', 'aysekonya04@gmail.com', 'participant', '2026-01-07 22:18:30.567635', '8cce033e707df06236500edb7e3e7e3c:975af40b973dc89a0d78af7653d9842ab0e6fc788418b44bb2c84fb6447fa5833c5894e1ab13a52d0e1f0935b214e7f9544c6163123acaa790ffe9858c1f06d1', 'Ayse Konya', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('15', 'aktersarmin2012@gmail.com', 'participant', '2026-01-07 22:18:30.623496', '0bce501d9290f6a7bdfa95129604a84e:c309f727ae4a7a507a9b742b5253389102bd79444f88bda915e20bd08affb49a692ac73d7031b5e0c5eba78a8a2327292c179ca90cd52f7bad70f7dbff34556c', 'Sarmin Akter', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('16', 'nazy_25@hotmail.co.uk', 'participant', '2026-01-07 22:18:30.691245', '553a4bc9a08458035799b0caf239673f:9880d635cfe29ed29fcba13a9e7932bb334ec0e698b3901770bb961a5cf5e7231f8dbf36b65f34dfa8ef4756ef8a142dbed1db0adc8dbed3b720ac1908aebfd7', 'Nazia Shabir', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('17', 'jamilakhan_786@hotmail.com', 'participant', '2026-01-07 22:18:30.744449', '0a0246e77593640811a235a68b0f965d:f6b483324fd8aee5ed849ae0683f56339a3008d8b17000f034479cf500de7c4e6eb36cae078b975e08fd1489942f0c07d32f8337284db1ac27226f83434330c3', 'Jamila Khan', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('18', 'nusayba212121@gmail.com', 'participant', '2026-01-07 22:18:30.79484', '5caaa1e62951b41115eea28b937027f9:e1b777ec703a5c8a096360fcf1730cea5b56d57df5990a1c24c3a8ac5060ad3d039b3035d009e5f4efc00708b23d0e082552121056347b71e88ced29e079e64d', 'Nusayba Nabeel', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('19', 'sulma@hotmail.co.uk', 'participant', '2026-01-07 22:18:30.852082', 'a9f1b7e2f55504654218b2cca8b2f848:17f659d6b82ef2e574c12a0c37d569ea0cf0821457f2773bfdc6b9e8ef197b49c256543f515e5b731690a2b4537b08287f89e89c9d7d84c9cbb19e49f1788c24', 'Sulma Irshad', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('20', 'sobiamhnaz748@gmail.com', 'participant', '2026-01-07 22:18:30.90754', 'f4608c71daea3d7d2f3dca9996e67836:730599ffb4fa60772a480fba16a0ab728552de5bad8b431582e1504d9069b95e8f3ede3d8066239903553a022119bd32bc4a7da1280797f63870b181cfba3825', 'Sobia Mehnaz', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('12', 'aymonab743@gmail.com', 'participant', '2026-01-07 22:18:30.420812', 'Rose42', 'Aymona Begum', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('21', 'iqrayaseenfaheem@gmail.com', 'participant', '2026-01-07 22:18:30.95934', 'a41c267aa5f748b8126968077e21029c:70069ff40c729c02909d763130a658c6686a5240a34ea26e0baa8fd67a22ade8f33b99b3d68829edb5793383a225cefad0b79d2135cb6e302fa3df29fe61c32c', 'Iqra Yaseen', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('22', 'samera_k_007@hotmail.com', 'participant', '2026-01-07 22:18:30.999554', '20c324bec4138a07a75e0d7448353668:10adcc44358bfef73c9f7e595fce4e25226b775ed203f90501eb3abe368e0b89b713ff319ef5b08bd77d9851a2d9dad0c93da17e99825456bef2578d8a9bd796', 'Samera Karim', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('23', 'raziakhanom3081@gmail.com', 'participant', '2026-01-07 22:18:31.039078', '99ea9322aec27fcaba1eafd15c3a938d:3a9c24c28d15301bb47b8b805d1ade89115f8e5433327216822aaaee1b0d4b96612cf21434802bd09eda5ca939d1f4378ccfb38f3da6616f217c966383d06b78', 'Razia Khanom', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('24', 'yasminvohra@hotmail.co.uk', 'participant', '2026-01-07 22:18:31.083275', '0bf1c866b8b452c26a06684983399fa2:41d339f13241e4c479fb5095843e38e68389f3de77000ae638aa72991da289e7311c3a5dbbae6a3b707e7de0846fce419ab464a2820def590087262cc7d8a44c', 'Yasmin Vohra', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('25', 'ish_jan@hotmail.com', 'participant', '2026-01-07 22:18:31.133558', '02051ab9849595df0300b0be4914d022:b8422ea8119fb43d7002689837873a3f1b2d37bd3eb6a08db6456c250482cca31cc2b714c2754431f84b1b044cd23d3b111692fb0dab84bcab072000708bbfcf', 'Ishrat Qasim', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('26', 'naharnazmun2007@gmail.com', 'participant', '2026-01-07 22:18:31.178805', 'f3b8fb36adcaf4d47c074e79692a36af:667e9f54fe29781eeeffb428b4933750598f9ba5f713e19233497882487ad8f54ab8fc9bfd70b027d3209b77f937d0520327373f7126edad31ac7f7dd81c0b5b', 'Nazmun Nahar Halima', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('27', 'muna_11@msn.com', 'participant', '2026-01-07 22:18:31.232765', 'd202ada1d6b5b237cce7c7a262301bc8:f71f933d4645fbce01df98644299c0d0ae37e5ffa036cfcd9c770ac279c72c621ffdbcad3177b6af1a279a8b797159e2b457c2cf7d6e27a9944ce14fe6919343', 'Muna Hajisaid', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('28', 'tyra.rehman@googlemail.com', 'participant', '2026-01-07 22:18:31.275672', '957fe25ed7beb4ea3f2dd5dfa03c1347:a999f783da84f6379926bdc9f3ab99d8b8aa925c6a04a37dd728f563306c003f64a381ada0af43717bc26c0ae78371156f70e21a9504b228b5aa69041feb9f8d', 'Tyra Rehman', NULL);
INSERT INTO public.users (id, email, role, created_at, password, name, profile_photo) VALUES ('29', 'rubyna.salim@gmail.com', 'participant', '2026-01-07 22:18:31.318873', '0b8316fb960bc98f5647c8610a1339ca:0f763e247d491a76ce2d9a65d1b7eb07cd075b677ccf483fc1ea649c563446d3afce95106aed16b505c7e1ea599aa44aa09a9c9fdf01eb589d1c9fb1bdcaea5b', 'Rubina Salim', NULL);

  -- Set sequences to correct next values
  SELECT pg_catalog.setval('public.facilitator_feedback_forms_id_seq', 1, false);
  SELECT pg_catalog.setval('public.facilitator_module_completions_id_seq', 1, false);
  SELECT pg_catalog.setval('public.module_submissions_id_seq', 2, true);
  SELECT pg_catalog.setval('public.participant_feedback_id_seq', 1, false);
  SELECT pg_catalog.setval('public.users_id_seq', 29, true);

  -- Add primary keys and constraints
  ALTER TABLE ONLY public.facilitator_feedback_forms ADD CONSTRAINT facilitator_feedback_forms_pkey PRIMARY KEY (id);
  ALTER TABLE ONLY public.facilitator_module_completions ADD CONSTRAINT facilitator_module_completions_pkey PRIMARY KEY (id);
  ALTER TABLE ONLY public.module_submissions ADD CONSTRAINT module_submissions_pkey PRIMARY KEY (id);
  ALTER TABLE ONLY public.participant_feedback ADD CONSTRAINT participant_feedback_pkey PRIMARY KEY (id);
  ALTER TABLE ONLY public.users ADD CONSTRAINT users_email_unique UNIQUE (email);
  ALTER TABLE ONLY public.users ADD CONSTRAINT users_pkey PRIMARY KEY (id);

  -- Add foreign keys
  ALTER TABLE ONLY public.facilitator_module_completions ADD CONSTRAINT facilitator_module_completions_facilitator_id_users_id_fk FOREIGN KEY (facilitator_id) REFERENCES public.users(id) ON DELETE CASCADE;
  ALTER TABLE ONLY public.module_submissions ADD CONSTRAINT module_submissions_user_id_users_id_fk FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;
  ALTER TABLE ONLY public.participant_feedback ADD CONSTRAINT participant_feedback_facilitator_id_users_id_fk FOREIGN KEY (facilitator_id) REFERENCES public.users(id) ON DELETE CASCADE;
  ALTER TABLE ONLY public.participant_feedback ADD CONSTRAINT participant_feedback_participant_id_users_id_fk FOREIGN KEY (participant_id) REFERENCES public.users(id) ON DELETE CASCADE;
  