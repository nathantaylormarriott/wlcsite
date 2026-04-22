import type { ModuleContent, QuestionItem } from "./schema";

// Session reflection questions for all modules
export const sessionReflectionQuestions: QuestionItem[] = [
  { id: "session_learned", question: "Today I learned:", type: "textarea" },
  { id: "session_enjoyed", question: "The activity I enjoyed most was:", type: "textarea" },
  { id: "session_challenging", question: "One thing I found challenging:", type: "textarea" },
  { id: "session_improve", question: "One thing I would improve for next week:", type: "textarea" },
  { id: "session_confident", question: "I feel more confident after today's session:", type: "radio", options: ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"] }
];

export const moduleContent: ModuleContent[] = [
  {
    weekNumber: 1,
    title: "Introduction to Your Leadership Journey",
    tagline: "What I Learned This Week Summary",
    intention: "This week introduces you to the programme and to your own leadership journey. You explored what leadership means to you, examples of leadership from your own life, the importance of women's voices in local democracy, how your confidence and identity connect to leadership, and the beginning of your Advocacy Project. You are not starting from scratch — you are starting from experience, strength, and community.",
    whatILearned: [
      "What leadership means to you",
      "Examples of leadership from your own life",
      "The importance of women's voices in local democracy",
      "How your confidence and identity connect to leadership",
      "The beginning of your Advocacy Project"
    ],
    leadershipGrowthQuestions: [
      { id: "woman_inspires", question: "A woman who inspires me is:", type: "textarea" },
      { id: "leadership_moment", question: "A moment I showed leadership was:", type: "textarea" },
      { id: "strengths", question: "My strengths as a leader include:", type: "textarea" },
      { id: "leadership_means", question: "Leadership means to me:", type: "textarea" },
      { id: "confidence_scale", question: "How confident do I feel using my voice today?", type: "scale", min: 0, max: 10 },
      { id: "group_agreement", question: "Write down the group's shared expectations:", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "community_issue", question: "What issue in your community affects you or someone you care about? (Think of parks, youth safety, transport, housing, schools, confidence, cohesion, women's safety, etc.)", type: "textarea" },
      { id: "why_matters", question: "Why does this issue matter to you personally? (This is the emotional reason that motivates your leadership.)", type: "textarea" },
      { id: "who_affected", question: "Who is most affected by this issue?", type: "checkbox", options: ["Children / young people", "Parents", "Women", "Elderly", "Minority groups", "Local residents", "Families", "Other"] },
      { id: "what_experienced", question: "What have you already seen, experienced or heard about this issue?", type: "textarea" }
    ],
    journalPrompt: "What leadership quality do I want to grow during this programme?"
  },
  {
    weekNumber: 2,
    title: "Storytelling for Impact & Using Your Story to Strengthen Your Advocacy Project",
    tagline: "Storytelling for Impact",
    intention: "This week helps participants discover the power of their personal story and understand how storytelling can influence, inspire, and move people to act. This is a MAJOR week for building their advocacy project.",
    whatILearned: [
      "Why stories are powerful in leadership",
      "How your life experiences shape your voice",
      "The 5-part structure of an impactful story",
      "How to craft a 90-second leadership story",
      "How storytelling can influence your community",
      "How to connect your story to your advocacy project"
    ],
    leadershipGrowthQuestions: [
      { id: "moment_changed", question: "A moment that changed me was…", type: "textarea" },
      { id: "challenge_overcame", question: "A challenge I overcame was…", type: "textarea" },
      { id: "woman_influenced", question: "A woman who influenced me was…", type: "textarea" },
      { id: "found_voice", question: "A time I found my voice was when…", type: "textarea" },
      { id: "story_hook", question: "Story Structure - Hook (Start with a moment that grabs attention):", type: "textarea" },
      { id: "story_problem", question: "Story Structure - Problem (What challenge or situation were you facing?):", type: "textarea" },
      { id: "story_turning", question: "Story Structure - Turning Point (What changed for you?):", type: "textarea" },
      { id: "story_outcome", question: "Story Structure - Outcome (What did you learn or achieve?):", type: "textarea" },
      { id: "story_cta", question: "Story Structure - Call to Action (What message do you want others to take?):", type: "textarea" },
      { id: "ninety_second_story", question: "Draft Your 90-Second Story:", type: "textarea" },
      { id: "pair_feedback", question: "What feedback did you receive from your partner?", type: "textarea" },
      { id: "how_felt", question: "How did it feel to tell your story?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "why_personal", question: "Why does your chosen issue matter to YOU personally? Think about your lived experience.", type: "textarea" },
      { id: "project_story_hook", question: "Write a 'Project Story Hook' - a short sentence that emotionally introduces your issue:", type: "textarea" },
      { id: "audience", question: "Who is the audience for your story?", type: "checkbox", options: ["Local residents", "Women / young women", "Councillors", "Schools / youth groups", "Community organisations", "MPs", "Online audiences", "Others"] },
      { id: "thirty_second_story", question: "Practise a 30-second version of your story:", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for Your Project:", type: "scale", min: 0, max: 10 }
    ],
    journalPrompt: "How can my story help change my community?"
  },
  {
    weekNumber: 3,
    title: "Understanding Imposter Syndrome, Building Confidence & Connecting It to Your Project",
    tagline: "Understanding Imposter Syndrome",
    intention: "This week deepens your confidence and helps you identify what holds you back — so you can grow as a leader and strengthen your advocacy project from the inside out.",
    whatILearned: [
      "What Imposter Syndrome is",
      "The five common types",
      "How your inner voice affects your confidence",
      "Grounding, breathing and speaking techniques",
      "How mindset connects to leadership",
      "How self-belief affects your ability to make change",
      "How your project is influenced by your confidence"
    ],
    leadershipGrowthQuestions: [
      { id: "imposter_thoughts", question: "Which imposter thoughts have I felt before?", type: "checkbox", options: ["I'm not good enough.", "Someone else could do this better.", "I don't know enough.", "Who am I to do this?", "People will judge me.", "I don't belong in this space."] },
      { id: "imposter_type", question: "My Imposter Syndrome Type(s):", type: "checkbox", options: ["The Perfectionist", "The Natural Genius", "The Soloist", "The Expert", "The Superwoman"] },
      { id: "imposter_reflection", question: "Write your reflection on your imposter syndrome type:", type: "textarea" },
      { id: "old_belief", question: "Choose ONE imposter belief - Old Belief:", type: "textarea" },
      { id: "new_belief", question: "New Empowering Belief:", type: "textarea" },
      { id: "skills_practiced", question: "Confidence Skills I Practised Today:", type: "checkbox", options: ["Belly breathing", "Grounding posture", "Slow, controlled voice", "Projection", "Letting go of perfection", "Speaking for 1 minute", "Rewriting limiting beliefs"] }
    ],
    advocacyProjectQuestions: [
      { id: "imposter_affects", question: "How does Imposter Syndrome affect my ability to speak about my issue?", type: "textarea" },
      { id: "inner_story_replace", question: "What inner story do I want to replace it with?", type: "textarea" },
      { id: "confident_action", question: "What is ONE small confident action I can take for my project this week?", type: "checkbox", options: ["Tell someone about the issue", "Share the problem in the group WhatsApp", "Speak to a friend or neighbour", "Write down my ideas", "Do 5 minutes of research", "Share one fact or experience", "Practise my 1-minute confidence speech"] },
      { id: "confidence_check", question: "Rate your confidence about your project this week:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why did you choose that number?", type: "textarea" }
    ],
    journalPrompt: "What part of myself do I need to believe in more to lead this project?"
  },
  {
    weekNumber: 4,
    title: "Voice, Body Language & Stage Presence - Speaking With Power About Your Project",
    tagline: "Voice, Body Language & Stage Presence",
    intention: "This week strengthens your physical confidence — your voice, posture, presence, and the way you enter a room. Your advocacy project depends on your ability to speak clearly and confidently, so this session is essential.",
    whatILearned: [
      "How your body and breath shape your confidence",
      "Techniques for voice projection",
      "How posture communicates leadership",
      "How to speak with presence",
      "How to stand, breathe, and deliver your message clearly",
      "How your physical confidence supports your advocacy project"
    ],
    preProgrammeSurvey: [
      { id: "pre_public_speaking", question: "Confidence in public speaking", type: "scale", min: 1, max: 10 },
      { id: "pre_sharing_opinions", question: "Confidence in sharing opinions in groups", type: "scale", min: 1, max: 10 },
      { id: "pre_local_democracy", question: "Understanding of local democracy", type: "scale", min: 1, max: 10 },
      { id: "pre_rights_equality", question: "Awareness of rights & equality", type: "scale", min: 1, max: 10 },
      { id: "pre_leadership_roles", question: "Comfort with leadership roles", type: "scale", min: 1, max: 10 },
      { id: "pre_safeguarding", question: "Knowledge of safeguarding principles", type: "scale", min: 1, max: 10 },
      { id: "pre_community_issues", question: "Ability to engage in community issues", type: "scale", min: 1, max: 10 },
      { id: "pre_hope_gain", question: "What do you hope to gain from this programme?", type: "textarea" },
      { id: "pre_current_strengths", question: "What are your current leadership strengths?", type: "textarea" },
      { id: "pre_areas_develop", question: "What areas would you like to develop?", type: "textarea" }
    ],
    leadershipGrowthQuestions: [
      { id: "posture_notes", question: "What you learned about Posture:", type: "textarea" },
      { id: "breathing_notes", question: "What you learned about Breathing:", type: "textarea" },
      { id: "projection_notes", question: "What you learned about Projection:", type: "textarea" },
      { id: "pace_clarity", question: "What you learned about Pace & Clarity:", type: "textarea" },
      { id: "what_helped", question: "What helped me feel more confident speaking?", type: "textarea" },
      { id: "what_challenging", question: "What felt challenging about speaking in front of others?", type: "textarea" },
      { id: "presence_score", question: "How confident did your body feel today?", type: "scale", min: 0, max: 10 }
    ],
    advocacyProjectQuestions: [
      { id: "one_sentence", question: "Write a clear, confident one-sentence description of your issue:", type: "textarea" },
      { id: "practice_felt", question: "Practise saying your sentence aloud using strong posture, belly breathing, slow pace, eye contact, and steady voice. Write how it felt:", type: "textarea" },
      { id: "issue_pitch", question: "Create a 30-second 'Issue Pitch' - The issue is, It affects, This matters because, I want to change:", type: "textarea" },
      { id: "pitch_reaction", question: "Speak your pitch to one person. Write down their reaction or your own reflections:", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for Your Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why this number?", type: "textarea" }
    ],
    journalPrompt: "How does my body support my voice and my leadership?"
  },
  {
    weekNumber: 5,
    title: "Leadership Styles – Understanding Your Strengths & How They Shape Your Project",
    tagline: "Leadership Styles",
    intention: "This week helps participants understand what kind of leader they naturally are, and how their leadership style can support their advocacy project. This is a reflective and empowering week.",
    whatILearned: [
      "The 6 main leadership styles",
      "Your natural style and strengths",
      "How different styles work in different situations",
      "The importance of self-awareness in leadership",
      "How leadership styles influence community projects",
      "How your style can shape your advocacy approach"
    ],
    leadershipGrowthQuestions: [
      { id: "main_style", question: "My main leadership style is:", type: "text" },
      { id: "secondary_style", question: "My secondary style is:", type: "text" },
      { id: "style_strengths", question: "Strengths of My Style (list 2-3):", type: "textarea" },
      { id: "areas_develop", question: "Areas I Want to Develop:", type: "textarea" },
      { id: "styles_admire", question: "Which styles from others inspire you?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "style_helps", question: "How does my leadership style help me with my issue?", type: "textarea" },
      { id: "behaviour_strengthen", question: "What leadership behaviour do I need to strengthen to move my project forward?", type: "textarea" },
      { id: "style_practice", question: "Which style would I like to practise more for my project?", type: "checkbox", options: ["Visionary", "Coach", "Democratic", "Pace-setter", "Servant", "Directive"] },
      { id: "why_style", question: "Why this style?", type: "textarea" },
      { id: "leadership_action", question: "One leadership action I will take for my project this week:", type: "checkbox", options: ["Talk to someone affected by the issue", "Ask someone to support or join my idea", "Do one hour of research", "Share my idea with a community group", "Write my SMART goal draft (early)", "Improve my confidence speech"] },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "What kind of leader do I want to be for my community?"
  },
  {
    weekNumber: 6,
    title: "Conflict Resolution & Decision-Making",
    tagline: "Using Transactional Analysis (TA) + a Psychodynamic Lens",
    intention: "This week builds your confidence handling disagreement with calm communication, mediation skills, and clear decisions. You explored TA ego states (Parent, Adult, Child), identified your default conflict response, recognised your triggers and body responses in conflict, practised the Return to Adult toolkit, tried simple mediation and listening skills, and used decision tools to support your advocacy project.",
    whatILearned: [
      "The TA ego states (Parent, Adult, Child)",
      "Your default conflict response",
      "Your triggers and body responses in conflict",
      "The Return to Adult toolkit",
      "Simple mediation and listening skills",
      "Decision tools to support your advocacy project"
    ],
    leadershipGrowthQuestions: [
      { id: "checkin_word", question: "Check-in: One word - how do I usually respond to conflict? (e.g. avoid, anxious, defensive, calm, upset, frustrated, confident, silent)", type: "text" },
      { id: "checkin_situations", question: "What situations tend to bring this response out in me?", type: "textarea" },
      { id: "ta_parent", question: "TA Reflection - Which PARENT behaviours do I recognise in myself under pressure?", type: "checkbox", options: ["\"You should...\" / \"That's not right\"", "Giving rules, advice, judging, rescuing", "Feeling responsible for everyone"] },
      { id: "ta_adult", question: "TA Reflection - Which ADULT behaviours do I recognise in myself under pressure?", type: "checkbox", options: ["Calm facts, curiosity, problem-solving", "Asking questions, seeking clarity", "Staying present, fair, respectful"] },
      { id: "ta_child", question: "TA Reflection - Which CHILD behaviours do I recognise in myself under pressure?", type: "checkbox", options: ["People-pleasing / fear of upsetting others", "Shutdown / silence / avoiding", "Emotional reaction / defiance / \"fine whatever\""] },
      { id: "ta_default_state", question: "In conflict, I most often go into:", type: "radio", options: ["Parent", "Adult", "Child"] },
      { id: "ta_looks_like", question: "What does that look like for me (tone, words, body language)?", type: "textarea" },
      { id: "conflict_style", question: "My conflict style:", type: "radio", options: ["Avoiding", "Accommodating", "Competing", "Compromising", "Collaborating"] },
      { id: "conflict_body", question: "What conflict feels like in my body:", type: "checkbox", options: ["Tight chest", "Fast heart", "Heat in face", "Shaky", "Stomach knots", "Blank mind", "Tears", "Numb", "Tense shoulders", "Urge to leave"] },
      { id: "conflict_body_other", question: "Other body responses:", type: "text" },
      { id: "style_ego_link", question: "TA link: When I use my conflict style, which ego state am I usually in? (e.g. Avoiding = Child (shutdown) / Parent (silent judgement))", type: "textarea" },
      { id: "conflict_meaning", question: "Psychodynamic Lens: What does conflict mean to me?", type: "checkbox", options: ["Rejection", "Disrespect", "Being misunderstood", "Loss of control", "Not being valued", "Fear of blame", "Fear of shame", "Fear of consequences"] },
      { id: "conflict_meaning_other", question: "Other meanings:", type: "text" },
      { id: "threat_response", question: "My threat response:", type: "radio", options: ["Freeze", "Appease", "Fight", "Withdraw"] },
      { id: "threat_shows_up", question: "How does this threat response show up for me?", type: "textarea" },
      { id: "return_adult_shift", question: "Return to Adult - Step 1: Name the shift. \"I notice I'm moving into ________________ (Parent/Child).\"", type: "text" },
      { id: "return_adult_regulate", question: "Return to Adult - Step 2: Regulate (choose 2):", type: "checkbox", options: ["Slow breath", "Feet on floor", "Lower my voice", "Pause 5 seconds", "Sip water", "Unclench jaw", "Relax shoulders"] },
      { id: "return_adult_language", question: "Return to Adult - Step 3: Adult language frames (choose 2):", type: "checkbox", options: ["\"Help me understand...\"", "\"What outcome do we both want?\"", "\"What facts do we agree on?\"", "\"What would be fair here?\"", "\"Let's slow down and take this one point at a time.\""] },
      { id: "boundary_line", question: "Return to Adult - Step 4: \"It's okay to disagree, but it's not okay to ____________.\" Write your boundary line:", type: "textarea" },
      { id: "ta_identify_1", question: "TA Practice: Identify the ego state - \"You always do this wrong.\" is:", type: "radio", options: ["Parent", "Adult", "Child"] },
      { id: "ta_identify_2", question: "TA Practice: Identify the ego state - \"Can we look at what happened and agree next steps?\" is:", type: "radio", options: ["Parent", "Adult", "Child"] },
      { id: "ta_identify_3", question: "TA Practice: Identify the ego state - \"Whatever. I'm done talking.\" is:", type: "radio", options: ["Parent", "Adult", "Child"] },
      { id: "ta_rewrite_original", question: "TA Practice: Choose one of the above and write the original:", type: "text" },
      { id: "ta_rewrite_adult", question: "Now rewrite it as an Adult response:", type: "textarea" },
      { id: "mediation_calmed", question: "Mediation Role-Play Reflection: What helped calm the situation?", type: "textarea" },
      { id: "mediation_escalated", question: "Mediation Role-Play Reflection: What escalated the situation?", type: "textarea" },
      { id: "mediation_differently", question: "What would I do differently next time as a leader?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "decision_to_make", question: "Decision-Making: Choose one decision you need to make about your advocacy project this week:", type: "textarea" },
      { id: "decision_tool", question: "Which decision tool will you use?", type: "radio", options: ["2-minute decision", "Pros-Cons-Impact Grid"] },
      { id: "two_min_problem", question: "If using 2-minute decision - What's the problem?", type: "textarea" },
      { id: "two_min_option", question: "If using 2-minute decision - What's the quickest safe option?", type: "textarea" },
      { id: "two_min_action", question: "If using 2-minute decision - What action can we take now?", type: "textarea" },
      { id: "grid_pros", question: "If using Pros-Cons-Impact Grid - Pros:", type: "textarea" },
      { id: "grid_cons", question: "If using Pros-Cons-Impact Grid - Cons:", type: "textarea" },
      { id: "grid_impact", question: "If using Pros-Cons-Impact Grid - Impact on others:", type: "textarea" },
      { id: "grid_longterm", question: "If using Pros-Cons-Impact Grid - Long-term consequences:", type: "textarea" },
      { id: "disagreements", question: "What disagreements might come up around your issue?", type: "textarea" },
      { id: "who_resist", question: "Who might resist and why?", type: "textarea" },
      { id: "best_conflict_style", question: "Best conflict style for my project:", type: "radio", options: ["Avoiding", "Accommodating", "Competing", "Compromising", "Collaborating"] },
      { id: "why_style", question: "Why this style?", type: "textarea" },
      { id: "calm_response", question: "Calm response sentence starter: \"I understand your concern... but what we're trying to do is...\" Write your sentence:", type: "textarea" }
    ],
    journalPrompt: "How do I want to respond as a leader when disagreements happen?"
  },
  {
    weekNumber: 7,
    title: "Emotional Intelligence (EI) & Active Listening – Using Emotional Awareness to Strengthen Your Advocacy Project",
    tagline: "Emotional Intelligence & Active Listening",
    intention: "This week builds the emotional foundations of leadership. A strong advocacy project requires not just strategy — but empathy, understanding, and emotional clarity. This week helps participants connect emotions with action, and relationships with leadership.",
    whatILearned: [
      "The 5 components of Emotional Intelligence",
      "How emotions influence communication",
      "How to manage triggers",
      "How to listen deeply and without judgment",
      "How empathy strengthens leadership",
      "How EI supports conflict resolution",
      "How emotional awareness strengthens your community project"
    ],
    leadershipGrowthQuestions: [
      { id: "self_awareness", question: "Rate Your EI Skills - Self-awareness (1-10):", type: "scale", min: 1, max: 10 },
      { id: "self_regulation", question: "Rate Your EI Skills - Self-regulation (1-10):", type: "scale", min: 1, max: 10 },
      { id: "empathy", question: "Rate Your EI Skills - Empathy (1-10):", type: "scale", min: 1, max: 10 },
      { id: "motivation", question: "Rate Your EI Skills - Motivation (1-10):", type: "scale", min: 1, max: 10 },
      { id: "social_skills", question: "Rate Your EI Skills - Social skills (1-10):", type: "scale", min: 1, max: 10 },
      { id: "emotion_project", question: "What emotion do I feel most often when I think about my project?", type: "textarea" },
      { id: "emotional_triggers", question: "What are my emotional triggers in leadership or teamwork?", type: "textarea" },
      { id: "listening_learned", question: "What did I learn about listening today?", type: "textarea" },
      { id: "listening_difficult", question: "What was difficult about listening without fixing?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "emotionally_impacted", question: "Who is emotionally impacted by your issue and how?", type: "textarea" },
      { id: "emotions_in_you", question: "What emotions does this issue create in YOU?", type: "textarea" },
      { id: "active_listening", question: "Talk to ONE person about your issue using active listening. What did they say?", type: "textarea" },
      { id: "their_emotions", question: "What emotions did THEY express?", type: "textarea" },
      { id: "emotional_understanding", question: "How can emotional understanding strengthen your advocacy project?", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why this number?", type: "textarea" }
    ],
    journalPrompt: "What emotions motivate my leadership — and how can they become my strength?"
  },
  {
    weekNumber: 8,
    title: "Women in Leadership Panel – Learning From Real Leaders & Applying It to Your Project",
    tagline: "Women in Leadership Panel",
    intention: "This week is all about inspiration, representation, and seeing leadership reflected in real women from your community. These stories help strengthen your own leadership identity and your confidence to lead your advocacy project.",
    whatILearned: [
      "Real stories from women leaders",
      "Challenges they faced and overcame",
      "How confidence grows through experience",
      "What leadership looks like in real life",
      "How women lead in councils, communities, charities, and local roles",
      "How listening to others builds your own leadership identity",
      "How their lessons can support your community issue"
    ],
    leadershipGrowthQuestions: [
      { id: "inspired", question: "What inspired me from the panel? (Write at least two things)", type: "textarea" },
      { id: "challenges_relate", question: "What challenges did the speakers overcome that I relate to?", type: "textarea" },
      { id: "strengths_seen", question: "What strengths did I see in the speakers that I also have (or want to develop)?", type: "textarea" },
      { id: "meaningful_advice", question: "What advice from the panel felt most meaningful to me?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "speaker_connects", question: "Which speaker's story connects most to your issue and why?", type: "textarea" },
      { id: "behaviours_copy", question: "What leadership behaviours do I want to copy or practise for my project?", type: "textarea" },
      { id: "community_leadership", question: "What did I learn about community leadership that will help my project?", type: "textarea" },
      { id: "action_inspired", question: "One action I will take for my project this week inspired by the panel:", type: "checkbox", options: ["Speak to a councillor", "Email a community organisation", "Share my project idea with someone new", "Write my first 'ask'", "Practise my pitch", "Do research on my issue"] },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why this number?", type: "textarea" }
    ],
    journalPrompt: "What did today show me about the leader I can become?"
  },
  {
    weekNumber: 9,
    title: "Political Literacy: How Local Councils Work & What It Means For Your Project",
    tagline: "Political Literacy: Local Councils",
    intention: "This week begins the Political Literacy module — one of the most important foundations for your advocacy project. Understanding how local councils operate helps you identify where your issue sits, who has power, and how change actually happens.",
    whatILearned: [
      "What a local council is",
      "How councils make decisions",
      "The difference between councillors, cabinet members, and officers",
      "What services the council controls",
      "How your voice fits into local decision-making",
      "How local systems connect to your community issue"
    ],
    leadershipGrowthQuestions: [
      { id: "key_things", question: "Key things I learned about councils:", type: "textarea" },
      { id: "surprised", question: "What surprised me the most about local government?", type: "textarea" },
      { id: "services_affect", question: "Which council services affect me or my community the most?", type: "checkbox", options: ["Housing", "Youth services", "Community safety", "Parks & leisure", "Social care", "Schools", "Transport & roads", "Rubbish & recycling", "Local development", "Public health"] },
      { id: "understanding_confidence", question: "How confident do I feel understanding local government now?", type: "scale", min: 0, max: 10 }
    ],
    advocacyProjectQuestions: [
      { id: "issue_sits", question: "Where does my issue sit within council responsibilities?", type: "textarea" },
      { id: "departments_connected", question: "Which departments or services are connected to my issue? (Write 1-3)", type: "textarea" },
      { id: "key_people", question: "Who are the key people connected to this issue?", type: "checkbox", options: ["Local councillors", "Cabinet member", "Council officers", "Residents", "Community groups", "Schools", "Youth workers", "Housing associations", "Police or PCSOs", "Public health teams"] },
      { id: "decisions_locally", question: "What decisions about my issue are made locally?", type: "textarea" },
      { id: "questions_council", question: "What questions do I have about how the council works (related to my issue)?", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "How does understanding the council help me lead change in my community?"
  },
  {
    weekNumber: 10,
    title: "Civic Roles: Councillors, MPs & Boards – Understanding Who Has Power in Your Issue",
    tagline: "Civic Roles: Councillors, MPs & Boards",
    intention: "This week deepens your understanding of public leadership. To create change, you must know who does what, who makes decisions, and who you will eventually speak to or influence in your advocacy project. This week helps you map the leadership landscape around your issue.",
    whatILearned: [
      "The role of Councillors in local government",
      "The role of MPs in national government",
      "The role of Boards (schools, NHS, housing, charities)",
      "The role of community leaders",
      "Which roles impact which types of issues",
      "How pathways into leadership look in real life",
      "How your issue fits into the public leadership system"
    ],
    leadershipGrowthQuestions: [
      { id: "interesting_roles", question: "Which roles did I find most interesting and why?", type: "textarea" },
      { id: "closest_experience", question: "Which roles feel closest to my lived experience?", type: "textarea" },
      { id: "furthest_inspire", question: "Which roles feel furthest — but inspire me the most?", type: "textarea" },
      { id: "learn_more", question: "Which role(s) do I want to learn more about in the future?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "most_influence", question: "Which role has the MOST influence over my issue?", type: "checkbox", options: ["Councillor", "Cabinet Member", "Council Officer", "MP", "School Governor / NHS Board / Housing Board", "Local charity", "Community group leader", "Other"] },
      { id: "why_most", question: "Write why:", type: "textarea" },
      { id: "some_influence", question: "Which role has SOME influence over my issue (secondary)?", type: "textarea" },
      { id: "support_role", question: "Which role could SUPPORT my project even if they don't have power?", type: "textarea" },
      { id: "leadership_map_power", question: "Leadership Map - People with power (decision-makers):", type: "textarea" },
      { id: "leadership_map_influence", question: "Leadership Map - People with influence (supporters):", type: "textarea" },
      { id: "leadership_map_affected", question: "Leadership Map - People affected (community members):", type: "textarea" },
      { id: "leadership_map_partner", question: "Leadership Map - People you can partner with:", type: "textarea" },
      { id: "person_research", question: "One person I can RESEARCH or LOOK UP this week is:", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "What type of leader do I want to become in my community — and why?"
  },
  {
    weekNumber: 11,
    title: "Elections & Voting – Understanding Democratic Power & How Your Project Fits Into It",
    tagline: "Elections & Voting",
    intention: "This week teaches you how elections work, why voting matters, and how democratic power influences your community issue. This is a key week for understanding how change happens through the ballot box AND through community voice.",
    whatILearned: [
      "The difference between local and general elections",
      "How voting works in the UK",
      "Why voter registration matters",
      "How to support others to vote",
      "Barriers people face when voting",
      "How democratic participation influences your issue",
      "How your project may connect to elections, politics, or representation"
    ],
    leadershipGrowthQuestions: [
      { id: "elections_learned", question: "Which elections did I learn about today?", type: "textarea" },
      { id: "surprised_elections", question: "What surprised me about how elections work?", type: "textarea" },
      { id: "voting_barriers", question: "What barriers to voting have I experienced or seen?", type: "checkbox", options: ["Lack of information", "Language barriers", "Feeling 'it doesn't matter'", "Fear or distrust", "No ID", "Accessibility issues", "Not being registered", "Not understanding the process", "Cultural or family influences"] },
      { id: "barriers_examples", question: "Write examples:", type: "textarea" },
      { id: "voting_confidence", question: "How confident do I now feel about the voting process?", type: "scale", min: 0, max: 10 }
    ],
    advocacyProjectQuestions: [
      { id: "local_national", question: "Does your issue link to local or national decisions?", type: "checkbox", options: ["Local council decisions", "National government decisions", "Both", "Not sure yet"] },
      { id: "explain_choice", question: "Explain your choice:", type: "textarea" },
      { id: "voting_help", question: "Would voting or political engagement help your issue? How?", type: "textarea" },
      { id: "who_vote", question: "Who needs to vote to help this issue gain attention?", type: "textarea" },
      { id: "community_barriers", question: "What barriers might YOUR community face in voting on this issue?", type: "textarea" },
      { id: "overcome_barriers", question: "What support could help overcome these barriers?", type: "textarea" },
      { id: "voting_message", question: "Create a 'Voting Matters' message linked to your issue: 'When we vote, we can improve ________ because ________.'", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "How does understanding elections strengthen my role as a community leader?"
  },
  {
    weekNumber: 12,
    title: "Mock Council Session – Experiencing Decision-Making & Using It to Strengthen Your Project",
    tagline: "Mock Council Session",
    intention: "This week gives you a real experience of how councils debate, discuss, challenge, and vote on decisions. This is a powerful confidence-building session that shows you how decisions are made, how voices influence outcomes, and how your project might one day be debated in a real council setting.",
    whatILearned: [
      "The structure of council meetings",
      "How debates happen",
      "The role of the Chair",
      "How decisions are discussed, amended, and voted on",
      "How to disagree respectfully",
      "How local democracy feels from the inside",
      "How your OWN issue could one day be presented to a council"
    ],
    leadershipGrowthQuestions: [
      { id: "role_played", question: "What role did I play today? (Chair, Councillor, Resident, Officer, Cabinet Member, Opposition, etc.)", type: "text" },
      { id: "speak_felt", question: "How did it feel to speak in a structured debate?", type: "textarea" },
      { id: "challenging", question: "What was challenging for me?", type: "textarea" },
      { id: "empowering", question: "What was empowering for me?", type: "textarea" },
      { id: "council_decisions", question: "What did I learn about how councils make decisions?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "motion", question: "Imagine YOUR issue is the motion being debated. Write the motion as if it were presented at a council meeting:", type: "textarea" },
      { id: "support_arguments", question: "What arguments would SUPPORT your motion? (List 2-3)", type: "textarea" },
      { id: "oppose_arguments", question: "What arguments might OPPOSE your motion? (List 1-2)", type: "textarea" },
      { id: "respond_opposition", question: "How would YOU respond to opposition calmly and confidently?", type: "textarea" },
      { id: "who_support", question: "Who in the council would MOST LIKELY support this issue?", type: "checkbox", options: ["Local councillor", "Cabinet member", "Council officer", "Community safety team", "Youth services", "Housing department", "Public health", "Local MPs", "Residents"] },
      { id: "who_oppose", question: "Who might oppose it, and why?", type: "textarea" },
      { id: "success_looks", question: "What would success look like if the council voted YES on your issue?", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    midProgrammeReview: [
      { id: "mid_public_speaking", question: "Public speaking confidence", type: "scale", min: 1, max: 10 },
      { id: "mid_leadership", question: "Leadership confidence", type: "scale", min: 1, max: 10 },
      { id: "mid_democracy", question: "Understanding democracy", type: "scale", min: 1, max: 10 },
      { id: "mid_community_action", question: "Taking action in the community", type: "scale", min: 1, max: 10 },
      { id: "mid_impacted_most", question: "What part of the programme has impacted you most so far?", type: "textarea" },
      { id: "mid_challenges", question: "What challenges have you faced in the first 12 weeks?", type: "textarea" },
      { id: "mid_campaign_feel", question: "How do you feel about your campaign idea?", type: "textarea" },
      { id: "mid_support_needed", question: "What support do you need for the second half?", type: "textarea" }
    ],
    journalPrompt: "What did today teach me about my power and my right to be heard?"
  },
  {
    weekNumber: 13,
    title: "Equality Act 2010 & Understanding Discrimination – Knowing Your Rights to Strengthen Your Voice & Your Project",
    tagline: "Equality Act 2010 & Understanding Discrimination",
    intention: "This week teaches the legal foundation of your rights. Understanding equality, discrimination, and protected characteristics helps you advocate for yourself, advocate for others, understand power structures, and build a fair, inclusive advocacy project.",
    whatILearned: [
      "What the Equality Act 2010 protects",
      "The 9 protected characteristics",
      "The different types of discrimination",
      "What harassment and victimisation look like",
      "How discrimination appears in everyday life",
      "How to recognise unfair treatment",
      "How discrimination connects to your issue",
      "How to use your rights confidently"
    ],
    leadershipGrowthQuestions: [
      { id: "characteristics", question: "Which protected characteristics did I learn about? List the ones you remember:", type: "textarea" },
      { id: "discrimination_types", question: "Which types of discrimination stood out to me?", type: "checkbox", options: ["Direct discrimination", "Indirect discrimination", "Harassment", "Victimisation"] },
      { id: "surprised", question: "What surprised you?", type: "textarea" },
      { id: "community_discrimination", question: "How might discrimination show up in my community?", type: "textarea" },
      { id: "important_part", question: "Which part of this session felt most important for me?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "affects_groups", question: "Does your issue affect certain groups more than others? Link to protected characteristics if relevant:", type: "textarea" },
      { id: "discrimination_present", question: "If discrimination is part of your issue, what type might be present?", type: "checkbox", options: ["Direct", "Indirect", "Harassment", "Victimisation", "Not sure yet"] },
      { id: "inequality_worse", question: "How does inequality make the issue worse?", type: "textarea" },
      { id: "protection_support", question: "Who may need protection or support related to this issue?", type: "textarea" },
      { id: "rights_protections", question: "What rights or legal protections could strengthen your project?", type: "textarea" },
      { id: "questions_rights", question: "What questions do I still have about rights & discrimination?", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "How does understanding my rights make me a stronger leader?"
  },
  {
    weekNumber: 14,
    title: "Understanding Bias, Lived Experience & Intersectionality – Deepening Your Insight Into Your Community Issue",
    tagline: "Understanding Bias & Intersectionality",
    intention: "This week builds on Week 13 by helping you explore unconscious bias, lived experience, how identity shapes everyday reality, how different disadvantages overlap (intersectionality), and how bias can affect your issue. This is a powerful, emotional, awareness-building week — designed to make your advocacy project more informed, compassionate, and effective.",
    whatILearned: [
      "What unconscious bias is",
      "How automatic assumptions shape behaviour",
      "How stereotypes affect opportunities",
      "That everyone has bias — the goal is awareness",
      "The meaning of intersectionality",
      "How different identities (race, gender, class, disability, religion etc.) overlap",
      "How bias and discrimination influence your community",
      "How all of this connects to your advocacy project"
    ],
    leadershipGrowthQuestions: [
      { id: "biases_recognised", question: "What unconscious biases did I recognise in myself?", type: "textarea" },
      { id: "assumptions_about_me", question: "What assumptions have people made about ME?", type: "textarea" },
      { id: "intersectionality_learned", question: "What did I learn about intersectionality? (Write in your own words)", type: "textarea" },
      { id: "case_study", question: "Which case study affected me the most — and why?", type: "textarea" },
      { id: "inclusive_leader", question: "How will I become a more inclusive leader?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "experience_differently", question: "Who experiences this issue differently because of their identity?", type: "textarea" },
      { id: "most_impacted", question: "Which groups are MOST impacted by this issue — and why?", type: "textarea" },
      { id: "bias_contribute", question: "How might unconscious bias contribute to this issue?", type: "textarea" },
      { id: "intersectionality_complicated", question: "How does intersectionality make the issue more complicated?", type: "textarea" },
      { id: "excluded_include", question: "Who is currently excluded from the conversation about this issue — and how can I include them?", type: "textarea" },
      { id: "assumptions_issue", question: "What assumptions do people make about the people affected by this issue?", type: "textarea" },
      { id: "unlearn_assumptions", question: "What assumptions have I made about this issue that I want to unlearn?", type: "textarea" },
      { id: "inclusive_fair", question: "What can I do to make my project more inclusive and fair?", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "What biases do I want to challenge in myself and my community — and how will this make me a better leader?"
  },
  {
    weekNumber: 15,
    title: "Safeguarding Principles – Protecting Yourself, Others & Your Community Project",
    tagline: "Safeguarding Principles",
    intention: "This week is essential for responsible community leadership. Safeguarding isn't about fear — it's about awareness, boundaries, safety, and knowing what to do when something doesn't feel right. As your advocacy project grows, you may interact with people who are vulnerable, distressed, or experiencing harm. This week prepares you to lead safely, responsibly, and confidently.",
    whatILearned: [
      "What safeguarding means",
      "Who safeguarding applies to",
      "Types of harm and abuse",
      "How to recognise early warning signs",
      "How to respond if someone shares a concern",
      "What good boundaries look like",
      "How to protect yourself as a leader",
      "How safeguarding connects to your project"
    ],
    leadershipGrowthQuestions: [
      { id: "safeguarding_means", question: "What does safeguarding mean to me now? Write your understanding in your own words:", type: "textarea" },
      { id: "harm_identifying", question: "Which types of abuse or harm do I now feel more confident identifying?", type: "checkbox", options: ["Emotional", "Physical", "Sexual", "Neglect", "Financial abuse", "Domestic abuse", "Discriminatory abuse", "Online abuse"] },
      { id: "warning_signs", question: "What signs of concern should leaders look out for? List 3:", type: "textarea" },
      { id: "my_boundaries", question: "What boundaries do I need as a community leader?", type: "textarea" },
      { id: "respond_concern", question: "What did I learn about how to respond if someone shares something worrying?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "vulnerable_people", question: "Does my issue involve people who might be vulnerable?", type: "checkbox", options: ["Young people", "Women", "Elderly people", "Disabled people", "Survivors of abuse", "People experiencing financial hardship", "People with mental health challenges", "Families under stress", "Not sure"] },
      { id: "vulnerable_explain", question: "Explain:", type: "textarea" },
      { id: "cause_distress", question: "Could talking about this issue cause distress or emotional impact?", type: "checkbox", options: ["Yes", "No", "Maybe"] },
      { id: "distress_explain", question: "Explain:", type: "textarea" },
      { id: "boundaries_protect_me", question: "What boundaries do I need to protect myself while doing this project?", type: "textarea" },
      { id: "boundaries_protect_others", question: "What boundaries do I need to protect OTHERS involved in the project?", type: "textarea" },
      { id: "report_concerns", question: "Who would I report concerns to if needed?", type: "textarea" },
      { id: "risks_aware", question: "What risks should I be aware of for my project? (List at least 1-3)", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "How can I lead safely, ethically, and with care for myself and others?"
  },
  {
    weekNumber: 16,
    title: "Inclusive Leadership: Creating Space for Every Voice",
    tagline: "Inclusive Leadership",
    intention: "This week focuses on understanding what it means to lead inclusively, ensuring that all voices are heard, respected, and valued within your community and your project. Inclusive leadership is about awareness, empathy, and intentional action. Strong leaders don't just lead, they create space for others to lead too. This session will help you reflect on your own leadership, recognise barriers to inclusion, and apply inclusive practices to your community work.",
    whatILearned: [
      "What inclusive leadership means",
      "Real-life examples of inclusive leadership",
      "Barriers that prevent inclusion",
      "The importance of awareness and empathy in leadership",
      "How to create safe and inclusive environments",
      "Practical ways to include others in decision-making",
      "How inclusion applies to your community project"
    ],
    leadershipGrowthQuestions: [
      { id: "inclusive_meaning", question: "What does inclusive leadership mean to me?", type: "textarea" },
      { id: "experience_what_happened", question: "When have I experienced inclusion or exclusion? What happened?", type: "textarea" },
      { id: "experience_feel", question: "How did it make you feel?", type: "textarea" },
      { id: "experience_different", question: "What could have been done differently?", type: "textarea" },
      { id: "inclusive_behaviours", question: "What behaviours make a leader inclusive? (Write at least 3)", type: "textarea" },
      { id: "learned_about_self", question: "What did I learn about myself today?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "who_excluded", question: "Who might be excluded from my project? (Think about groups or individuals who may not feel included)", type: "textarea" },
      { id: "why_excluded", question: "Why might they be excluded? (e.g. language barriers, confidence levels, cultural differences, accessibility, fear or lack of trust)", type: "textarea" },
      { id: "include_actions", question: "What can I do to include them? (Write 2-3 actions)", type: "textarea" },
      { id: "safe_environment", question: "How will I create a safe and inclusive environment? (Think about how you communicate, listen, and manage group dynamics)", type: "textarea" },
      { id: "inclusion_commitment", question: "Choose ONE inclusion action you will commit to in your project (e.g. make space for quieter voices, check understanding, adapt communication style, actively listen):", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for Inclusive Leadership:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "What kind of inclusive leader am I becoming, and how will I ensure others feel seen, heard, and valued?"
  },
  {
    weekNumber: 17,
    title: "Identifying Community Issues & Root Causes – Building the Foundation of Your Advocacy Project",
    tagline: "Identifying Community Issues & Root Causes",
    intention: "This is a big milestone week: You officially begin building the full structure of your advocacy project. By the end of this week, you will have a clear issue, root cause understanding, and preliminary project direction. This session shifts you from personal leadership → community leadership.",
    whatILearned: [
      "What makes something a 'community issue'",
      "Symptoms vs. root causes",
      "Mapping your community",
      "Seeing the bigger picture of how issues connect",
      "Why understanding the root causes makes your project stronger",
      "How to choose an issue that is meaningful, realistic, and actionable",
      "The difference between a personal problem and a collective community challenge"
    ],
    leadershipGrowthQuestions: [
      { id: "issues_identified", question: "What community issues did my group identify today? (Write 3-5 ideas)", type: "textarea" },
      { id: "connects_personally", question: "Which of these issues connect to me personally? Why?", type: "textarea" },
      { id: "emotions_problems", question: "What emotions come up when I think about community problems?", type: "checkbox", options: ["Hope", "Anger", "Sadness", "Frustration", "Motivation", "Fear", "Confusion", "Empowerment"] },
      { id: "symptoms_vs_root", question: "What did I learn about the difference between symptoms and root causes?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "chosen_issue", question: "My chosen community issue is: (Be specific)", type: "textarea" },
      { id: "who_affected", question: "Who is affected by this issue — and how?", type: "textarea" },
      { id: "symptom", question: "Write ONE symptom of the issue:", type: "textarea" },
      { id: "root_cause_1", question: "Root Cause 1:", type: "textarea" },
      { id: "root_cause_2", question: "Root Cause 2:", type: "textarea" },
      { id: "root_cause_3", question: "Root Cause 3 (optional):", type: "textarea" },
      { id: "five_whys_1", question: "5 Whys - What is happening?", type: "textarea" },
      { id: "five_whys_2", question: "5 Whys - Why is this happening?", type: "textarea" },
      { id: "five_whys_3", question: "5 Whys - Why does THAT happen?", type: "textarea" },
      { id: "five_whys_4", question: "5 Whys - Why does the deeper issue exist?", type: "textarea" },
      { id: "five_whys_5", question: "5 Whys - What is the real underlying cause?", type: "textarea" },
      { id: "most_important_root", question: "Which root cause feels MOST important to address first?", type: "textarea" },
      { id: "if_solved", question: "If this problem was solved, what would improve in your community?", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "What does my community need most right now — and how am I becoming part of the solution?"
  },
  {
    weekNumber: 18,
    title: "Campaign Planning Foundations – Turning Your Issue Into a Real Plan",
    tagline: "Campaign Planning Foundations",
    intention: "This is a powerful project-building week. Now that you have chosen your issue and understood the root causes, this week teaches you how to turn your idea into a structured, strategic advocacy campaign. By the end of this week, you will have a draft SMART goal, a clearer direction, first steps towards your action plan, and understanding of what makes a campaign strong. This is where your project comes to life.",
    whatILearned: [
      "What a campaign is",
      "Different types of campaigns (awareness, behaviour change, policy, service improvement)",
      "What makes a campaign effective",
      "The importance of clear goals",
      "How to write SMART goals",
      "The difference between vision and action",
      "How campaigns influence decision-makers",
      "How your idea can become real"
    ],
    leadershipGrowthQuestions: [
      { id: "campaign_type", question: "What type of campaign am I most interested in?", type: "checkbox", options: ["Raising awareness", "Changing behaviour", "Improving services", "Influencing council decisions", "Supporting women or young people", "Strengthening community connections", "Policy change", "Reducing stigma", "Safety or wellbeing"] },
      { id: "most_helpful", question: "What did I find most helpful today?", type: "textarea" },
      { id: "difficult_unfamiliar", question: "What part of campaigning feels difficult or unfamiliar to me?", type: "textarea" },
      { id: "strengths_campaign", question: "What strengths can I bring to a campaign?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "smart_specific", question: "SMART Goal - Specific: What EXACT change do you want to see?", type: "textarea" },
      { id: "smart_measurable", question: "SMART Goal - Measurable: How will you know you succeeded?", type: "textarea" },
      { id: "smart_achievable", question: "SMART Goal - Achievable: Is this realistic for your community?", type: "textarea" },
      { id: "smart_relevant", question: "SMART Goal - Relevant: Why does this matter?", type: "textarea" },
      { id: "smart_timebound", question: "SMART Goal - Time-bound: When do you aim to achieve this by?", type: "textarea" },
      { id: "smart_goal", question: "MY SMART GOAL (combine all answers into one sentence):", type: "textarea" },
      { id: "who_benefit", question: "Who will benefit from this goal?", type: "textarea" },
      { id: "evidence_needed", question: "What evidence do I have that this goal is needed?", type: "textarea" },
      { id: "first_action", question: "What FIRST ACTION will I take to move toward my goal?", type: "checkbox", options: ["Research statistics", "Speak to someone affected", "Contact a community group", "Map key stakeholders", "Write a message or post", "Draft my pitch", "Set up a meeting"] },
      { id: "barriers_solutions", question: "What might stop me and how will I overcome it?", type: "textarea" },
      { id: "support_needed", question: "What support do I need to achieve this goal?", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "What change do I truly want to create — and why is it important to me?"
  },
  {
    weekNumber: 19,
    title: "Building Partnerships & Coalitions – Growing Your Project Through Support & Collaboration",
    tagline: "Building Partnerships & Coalitions",
    intention: "This week is about power through people. Your advocacy project becomes stronger when you build relationships, collaborate with others, and invite the community into your work. This session teaches you how to identify partners, approach them, and understand why partnerships make campaigns successful.",
    whatILearned: [
      "Why partnerships matter",
      "How collaboration increases impact",
      "Who your potential allies could be",
      "The difference between influence, power, and support",
      "How to approach organisations and leaders",
      "What makes a good partnership",
      "How to communicate confidently with potential supporters",
      "How partnerships help move a campaign forward"
    ],
    leadershipGrowthQuestions: [
      { id: "potential_partners", question: "Which potential partners did I learn about today?", type: "textarea" },
      { id: "strengths_partnerships", question: "What strengths do I bring to partnerships?", type: "textarea" },
      { id: "challenging_partnerships", question: "What part of partnership-building feels challenging for me?", type: "textarea" },
      { id: "outreach_learned", question: "What did I learn from practising outreach messages?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "ecosystem_power", question: "Partnership Ecosystem Map - People with POWER (decision-makers):", type: "textarea" },
      { id: "ecosystem_influence", question: "Partnership Ecosystem Map - People with INFLUENCE (supporters):", type: "textarea" },
      { id: "ecosystem_affected", question: "Partnership Ecosystem Map - People affected by the issue:", type: "textarea" },
      { id: "ecosystem_partner", question: "Partnership Ecosystem Map - People you can partner with:", type: "textarea" },
      { id: "top_3_partners", question: "List your TOP 3 potential partners:", type: "textarea" },
      { id: "why_these_3", question: "Why these 3?", type: "textarea" },
      { id: "partner_1_brings", question: "What could Partner 1 bring to your project?", type: "textarea" },
      { id: "partner_2_brings", question: "What could Partner 2 bring to your project?", type: "textarea" },
      { id: "partner_3_brings", question: "What could Partner 3 bring to your project?", type: "textarea" },
      { id: "outreach_message", question: "Draft a simple outreach message to your FIRST partner:", type: "textarea" },
      { id: "contact_first", question: "Which partner will you contact FIRST? Why?", type: "textarea" },
      { id: "support_reach_out", question: "What support do YOU need to confidently reach out?", type: "checkbox", options: ["Confidence", "A script", "Information", "Someone to practice with", "Clarity on my ask"] },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "How does collaboration make me a stronger leader — and who do I want beside me on this journey?"
  },
  {
    weekNumber: 20,
    title: "Grassroots Leadership & Advocacy Skills",
    tagline: "Learning From Real Leaders & Strengthening Your Own Campaign",
    intention: "This week is all about real-life inspiration and practical advocacy skills. You learn from a guest grassroots leader AND build the communication skills you need for your own advocacy project. This is a transformational week where your project becomes clearer, stronger, and more confident.",
    whatILearned: [
      "The journey of a real grassroots leader",
      "How community projects begin in small ways",
      "Barriers leaders face and how they overcome them",
      "The importance of resilience and purpose",
      "How stories influence change",
      "How to create an advocacy pitch",
      "How to speak clearly about your project",
      "How leadership grows through experience",
      "Leadership isn't perfection — it's persistence, courage, and community support"
    ],
    leadershipGrowthQuestions: [
      { id: "inspired_most", question: "What inspired me most from today's guest speaker?", type: "textarea" },
      { id: "challenge_related", question: "What challenge from their journey did I relate to?", type: "textarea" },
      { id: "strengths_shared", question: "What strengths did they show that I also have (or want to grow)?", type: "textarea" },
      { id: "practical_tips", question: "What practical tips did I learn from the speaker?", type: "textarea" },
      { id: "advocacy_skill_practise", question: "Which advocacy skill do I want to practise more?", type: "checkbox", options: ["Storytelling", "Confidence", "Clear asks", "Outreach", "Networking", "Speaking to decision-makers", "Planning", "Research"] }
    ],
    advocacyProjectQuestions: [
      { id: "pitch_issue", question: "Advocacy Pitch - The Issue: What problem are you addressing?", type: "textarea" },
      { id: "pitch_who_affected", question: "Advocacy Pitch - Who It Affects: Who is impacted?", type: "textarea" },
      { id: "pitch_why_matters", question: "Advocacy Pitch - Why It Matters: Why is this important to you and your community?", type: "textarea" },
      { id: "pitch_change_wanted", question: "Advocacy Pitch - The Change You Want: What specific change are you hoping to see?", type: "textarea" },
      { id: "full_pitch", question: "Now combine all four into a 30-second advocacy pitch:", type: "textarea" },
      { id: "pitch_felt", question: "How did it feel to practise your pitch out loud?", type: "textarea" },
      { id: "pitch_feedback", question: "What feedback did you receive (if you shared it)?", type: "textarea" },
      { id: "pitch_strengthen", question: "What part of your pitch do you want to strengthen?", type: "textarea" },
      { id: "pitch_next_action", question: "What action will you take NEXT with your pitch?", type: "checkbox", options: ["Send it to someone", "Practise it again", "Use it in a conversation", "Share it in the group", "Use it to contact a partner", "Keep refining it"] },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "confidence_why", question: "Why this confidence level?", type: "textarea" }
    ],
    journalPrompt: "What did this week's leader teach me about resilience, courage, and speaking up for what I believe in?"
  },
  {
    weekNumber: 21,
    title: "Independent Project Week",
    tagline: "Strengthening, Refining & Completing Your Advocacy Project Foundation",
    intention: "This week is self-directed, meaning there is no formal in-person session. Instead, you are given protected time to work on your advocacy project and prepare for your Week 22 presentation. This week is essential for deepening your project, organising your ideas, filling any gaps, polishing your pitch, and getting support from your facilitator if needed.",
    whatILearned: [
      "Reviewing your project so far",
      "Strengthening your SMART goal",
      "Improving your pitch",
      "Finishing your stakeholder map",
      "Planning your first actions",
      "Identifying support you need",
      "Getting ready to present your idea next week",
      "Leadership grows through consistency, clarity, and confidence"
    ],
    leadershipGrowthQuestions: [
      { id: "project_strongest", question: "What part of my project feels strongest right now?", type: "textarea" },
      { id: "project_unclear", question: "What part still feels unclear or unfinished?", type: "textarea" },
      { id: "facilitator_support", question: "What support do I need from my facilitator this week?", type: "textarea" },
      { id: "skill_improving", question: "Which leadership skill am I improving the most?", type: "checkbox", options: ["Confidence", "Communication", "Planning", "Research", "Decision-making", "Problem solving", "Empathy", "Networking", "Storytelling"] },
      { id: "skill_why", question: "Why this skill?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "issue_statement", question: "My Issue Statement: Rewrite your issue in 1-2 clear sentences.", type: "textarea" },
      { id: "root_cause_summary", question: "My Root Cause Summary: List the TRUE underlying reasons this issue exists.", type: "textarea" },
      { id: "smart_goal_final", question: "My SMART Goal (Final Draft): Write your updated, clearer version.", type: "textarea" },
      { id: "stakeholder_decision_makers", question: "Stakeholder Map - Decision-makers:", type: "textarea" },
      { id: "stakeholder_influencers", question: "Stakeholder Map - Influencers/supporters:", type: "textarea" },
      { id: "stakeholder_affected", question: "Stakeholder Map - People affected:", type: "textarea" },
      { id: "stakeholder_partners", question: "Stakeholder Map - Possible partners:", type: "textarea" },
      { id: "advocacy_pitch_refined", question: "My 30-Second Advocacy Pitch (Updated and refined):", type: "textarea" },
      { id: "action_1", question: "My First 3 Actions - Action 1:", type: "textarea" },
      { id: "action_2", question: "My First 3 Actions - Action 2:", type: "textarea" },
      { id: "action_3", question: "My First 3 Actions - Action 3:", type: "textarea" },
      { id: "barrier_1", question: "Barriers & Solutions - Barrier 1:", type: "textarea" },
      { id: "solution_1", question: "Barriers & Solutions - Solution 1:", type: "textarea" },
      { id: "barrier_2", question: "Barriers & Solutions - Barrier 2:", type: "textarea" },
      { id: "solution_2", question: "Barriers & Solutions - Solution 2:", type: "textarea" },
      { id: "support_needs", question: "My Support Needs: Who or what will help me succeed?", type: "textarea" },
      { id: "readiness_present", question: "How ready do I feel to present next week?", type: "scale", min: 0, max: 10 },
      { id: "readiness_why", question: "Why this number?", type: "textarea" }
    ],
    journalPrompt: "What have I learned about myself through building this project from Week 1 to now?"
  },
  {
    weekNumber: 22,
    title: "Advocacy Project Presentations",
    tagline: "Sharing Your Leadership & Your Vision for Change",
    intention: "This week is one of the most powerful milestones in your leadership journey. You present the advocacy project you've been building since Week 1 — your issue, your story, your root causes, your SMART goal, your stakeholders, and your plan for impact. This is NOT a 'test.' This is a celebration of your leadership, your growth, and your voice.",
    whatILearned: [
      "Public speaking",
      "Presenting your advocacy project",
      "Sharing your story with confidence",
      "Communicating your idea clearly",
      "Listening to others' projects",
      "Reflecting on feedback",
      "Feeling proud of your leadership journey",
      "Standing in your voice and power",
      "Your voice matters — and when you speak, people listen"
    ],
    leadershipGrowthQuestions: [
      { id: "feel_before", question: "How did I feel BEFORE presenting? (e.g. nervous, excited, unsure, confident, proud)", type: "textarea" },
      { id: "feel_while", question: "How did I feel WHILE presenting?", type: "textarea" },
      { id: "feel_after", question: "How did I feel AFTER presenting?", type: "textarea" },
      { id: "strengths_shown", question: "What strengths did I show when presenting?", type: "checkbox", options: ["Confidence", "Clarity", "Eye contact", "Strong message", "Good pacing", "Passion", "Leadership", "Preparation", "Calmness"] },
      { id: "feedback_received", question: "What feedback did I receive? Write the positive reflections given to you:", type: "textarea" },
      { id: "learned_from_others", question: "What did I learn from listening to other women's projects?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "project_strongest", question: "What part of my project felt strongest in my presentation?", type: "textarea" },
      { id: "project_improve", question: "What part do I want to improve or make clearer?", type: "textarea" },
      { id: "smart_goal_rewrite", question: "Rewrite your SMART goal if needed (clean + clear):", type: "textarea" },
      { id: "pitch_rewrite", question: "Rewrite your pitch if needed (smooth + confident):", type: "textarea" },
      { id: "next_steps", question: "What next step do I want to take after the programme ends?", type: "checkbox", options: ["Keep developing this project", "Partner with someone I met", "Speak to a councillor", "Share my issue online", "Join a community group", "Volunteer", "Apply for a leadership role", "Start a small action in my neighbourhood", "Explore running for school governor/council", "Continue networking"] },
      { id: "next_steps_why", question: "Which one(s) and why:", type: "textarea" },
      { id: "confidence_after_presenting", question: "Confidence Check-In After Presenting:", type: "scale", min: 0, max: 10 },
      { id: "confidence_why", question: "Why?", type: "textarea" }
    ],
    evaluationCriteria: [
      { id: "eval_issue_identified", question: "Clear issue identified", type: "radio", options: ["Yes", "Somewhat", "No"] },
      { id: "eval_evidence", question: "Strong evidence included", type: "radio", options: ["Yes", "Somewhat", "No"] },
      { id: "eval_call_to_action", question: "Clear call to action", type: "radio", options: ["Yes", "Somewhat", "No"] },
      { id: "eval_partnership", question: "Partnership plan", type: "radio", options: ["Yes", "Somewhat", "No"] },
      { id: "eval_next_steps", question: "Feasible next steps", type: "radio", options: ["Yes", "Somewhat", "No"] },
      { id: "eval_impact_hope", question: "What impact do you hope your project will have?", type: "textarea" },
      { id: "eval_next_after", question: "What are your next steps after the programme?", type: "textarea" }
    ],
    journalPrompt: "What did presenting my project teach me about my potential as a leader?"
  },
  {
    weekNumber: 23,
    title: "Personal Development Planning (PDP)",
    tagline: "Designing Your Future Leadership Journey",
    intention: "You have spent 22 weeks building your confidence, your voice, your project, and your leadership identity. Now, in Week 23, you begin planning your future — what kind of leader you want to become, and how your advocacy project fits into your long-term path. This is a deeply reflective and empowering week.",
    whatILearned: [
      "What a Personal Development Plan (PDP) is",
      "Why leaders need a long-term vision",
      "How to recognise your strengths and growth areas",
      "How to set meaningful leadership goals",
      "How to plan your next steps beyond the programme",
      "How your advocacy project connects to your future leadership",
      "How to use your voice in new spaces",
      "Leadership is not a moment — it is a journey"
    ],
    leadershipGrowthQuestions: [
      { id: "proudest_moment", question: "My proudest moment from this programme was:", type: "textarea" },
      { id: "skills_developed", question: "Skills I have developed during Women Leading Change:", type: "checkbox", options: ["Confidence speaking", "Leadership presence", "Advocacy skills", "Conflict resolution", "Emotional intelligence", "Listening", "Planning", "Networking", "Project building", "Political understanding", "Community engagement", "Storytelling"] },
      { id: "leadership_strengths", question: "What leadership strengths do I now recognise in myself?", type: "textarea" },
      { id: "still_improve", question: "What do I still want to improve or develop?", type: "textarea" },
      { id: "long_term_vision", question: "My long-term leadership vision (Think big — dream boldly):", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "continue_project", question: "Do I want to continue developing my advocacy project after the programme?", type: "checkbox", options: ["Yes, a lot", "Yes, maybe", "I'm not sure yet", "Not right now"] },
      { id: "continue_why", question: "Why?", type: "textarea" },
      { id: "impact_6_12_months", question: "What impact do I want my project to make in the next 6-12 months?", type: "textarea" },
      { id: "opportunities_open", question: "What opportunities could my project open for me?", type: "checkbox", options: ["Speaking opportunities", "Partnership roles", "Working with councillors", "Joining a board", "Community leadership roles", "Volunteering", "Networking pathways", "Job opportunities", "Starting a new initiative", "Becoming a mentor"] },
      { id: "future_roles", question: "What leadership roles might interest me in the future?", type: "checkbox", options: ["School governor", "Councillor", "Charity trustee", "Community organiser", "Campaigner", "Youth leader", "Public speaker", "Project lead", "Mentor", "Other"] },
      { id: "roles_why", question: "Write 'why' for 1-2 roles:", type: "textarea" },
      { id: "one_year_goals", question: "My 1-year leadership goals (choose 1-3):", type: "textarea" },
      { id: "skills_development_plan", question: "My skills development plan (what I want to learn next):", type: "textarea" },
      { id: "mentor", question: "My Leadership Support Network - Mentor:", type: "textarea" },
      { id: "champion", question: "My Leadership Support Network - Champion/Supporter:", type: "textarea" },
      { id: "community_contact", question: "My Leadership Support Network - Community contact:", type: "textarea" },
      { id: "organisation", question: "My Leadership Support Network - Organisation:", type: "textarea" },
      { id: "confidence_future", question: "Confidence Check-In for My Leadership Future:", type: "scale", min: 0, max: 10 },
      { id: "confidence_why", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "What kind of leader do I want to be in 1 year? In 5 years? And how will I take the first step?"
  },
  {
    weekNumber: 24,
    title: "Networking Event",
    tagline: "Building Professional Relationships & Creating Opportunities for Your Leadership Future",
    intention: "This week is one of the most exciting and confidence-building sessions of the entire programme. You meet councillors, MPs, community leaders, organisations, and other key people who influence your community. This week teaches you how to introduce yourself professionally, share your project confidently, build relationships, ask meaningful questions, and expand your leadership network. This is the week where you step into your identity as a community leader.",
    whatILearned: [
      "How to introduce yourself with confidence",
      "How to share your advocacy project clearly",
      "How networking creates opportunities",
      "How leaders build relationships",
      "How to speak to professionals in relaxed conversation",
      "How networking can strengthen your project",
      "How to overcome nerves and build presence",
      "Networking is not about confidence — it is about connection"
    ],
    leadershipGrowthQuestions: [
      { id: "feel_before_event", question: "How did I feel before the networking event?", type: "textarea" },
      { id: "what_helped_confidence", question: "What helped me feel more confident during the event?", type: "textarea" },
      { id: "guests_connected", question: "Which guests did I connect with? List names or roles:", type: "textarea" },
      { id: "positive_feedback", question: "What positive things did people say about my project?", type: "textarea" },
      { id: "learned_from_professionals", question: "What did I learn from speaking to professionals and leaders?", type: "textarea" },
      { id: "strengths_shown", question: "What strengths did I show tonight?", type: "checkbox", options: ["Confidence", "Clear communication", "Asking good questions", "Speaking about my project", "Leadership presence", "Courage", "Professionalism", "Openness", "Social skills"] }
    ],
    advocacyProjectQuestions: [
      { id: "interest_shown", question: "Who showed interest in your project and why?", type: "textarea" },
      { id: "advice_ideas", question: "What advice or ideas did you receive about your issue?", type: "textarea" },
      { id: "opportunities_tonight", question: "What opportunities came from tonight's conversations?", type: "checkbox", options: ["Possible partnership", "Someone wants to meet again", "Invitation to a community event", "Information about funding", "Contact with a councillor", "Contact with an organisation", "Motivation to continue the project", "New knowledge about the issue", "A confidence boost", "A new direction or idea"] },
      { id: "opportunities_details", question: "Write details if you can:", type: "textarea" },
      { id: "follow_up_action", question: "What ONE follow-up action will I take from this event?", type: "checkbox", options: ["Message a contact", "Arrange a meeting", "Research something new", "Share my pitch again", "Connect on social media", "Attend an event", "Update my project notes"] },
      { id: "follow_up_chosen", question: "Your chosen action:", type: "textarea" },
      { id: "remember_as_leader", question: "What do I want people to remember about me as a leader?", type: "textarea" },
      { id: "confidence_after_networking", question: "Confidence Check-In After Networking:", type: "scale", min: 0, max: 10 },
      { id: "confidence_why", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "What did tonight teach me about my power, my voice, and the spaces I belong in?"
  },
  {
    weekNumber: 25,
    title: "Celebration, Certificates & Your Leadership Legacy",
    tagline: "Stepping Into the Women Leading Change Alumni Network",
    intention: "This is the final week of your 25-week leadership journey. Tonight is about celebration, pride, reflection, and recognising HOW FAR YOU HAVE COME. You are not the same woman who walked into Week 1. You are more confident, more informed, more powerful, more connected, and more ready to lead change. This final workbook section helps you reflect deeply, close this chapter, and step into the next one as part of the Women Leading Change Alumni Network.",
    whatILearned: [
      "Your personal journey",
      "Your growth as a leader",
      "The strengths you discovered",
      "Your advocacy project",
      "Your voice and confidence",
      "Your future leadership path",
      "The power of sisterhood in the group",
      "The importance of celebrating yourself",
      "Leadership is not a destination — it is a lifelong identity"
    ],
    leadershipGrowthQuestions: [
      { id: "feel_week_1", question: "How did I feel walking into Week 1?", type: "textarea" },
      { id: "feel_now", question: "How do I feel NOW, at Week 25?", type: "textarea" },
      { id: "three_qualities_grown", question: "What 3 leadership qualities have grown the MOST in me?", type: "textarea" },
      { id: "moment_never_forget", question: "What moment from this programme I will never forget — and why?", type: "textarea" },
      { id: "women_inspired", question: "Which women in the group inspired me the most? What did I learn from them?", type: "textarea" },
      { id: "confidence_change", question: "How has my confidence changed since Week 1?", type: "scale", min: 0, max: 10 },
      { id: "confidence_explain", question: "Explain your choice:", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "continue_project", question: "Do you want to continue your advocacy project?", type: "checkbox", options: ["Yes — I am committed", "Yes — but slowly", "I want to explore other ideas first", "I may return to it later", "I feel complete with it for now"] },
      { id: "continue_why", question: "Explain why:", type: "textarea" },
      { id: "achieve_3_months", question: "What is ONE thing I want to achieve in the NEXT 3 MONTHS related to my project or leadership?", type: "textarea" },
      { id: "achieve_12_months", question: "What is ONE thing I want to achieve in the NEXT 12 MONTHS?", type: "textarea" },
      { id: "biggest_long_term_impact", question: "What is the BIGGEST long-term impact I dream of making? (Think: 5 years, future roles, community change, leadership growth)", type: "textarea" },
      { id: "alumni_network", question: "How will I stay connected to the Women Leading Change Alumni Network?", type: "checkbox", options: ["WhatsApp group", "Events", "Workshops", "Supporting new participants", "Networking", "Taking up opportunities shared", "Staying connected with sisters in the group"] },
      { id: "commitment_to_self", question: "What commitment do I make to MYSELF and my leadership from today onwards? I commit to...", type: "textarea" }
    ],
    postProgrammeSurvey: [
      { id: "post_public_speaking", question: "Confidence in public speaking", type: "scale", min: 1, max: 10 },
      { id: "post_sharing_opinions", question: "Confidence in sharing opinions in groups", type: "scale", min: 1, max: 10 },
      { id: "post_local_democracy", question: "Understanding of local democracy", type: "scale", min: 1, max: 10 },
      { id: "post_rights_equality", question: "Awareness of rights & equality", type: "scale", min: 1, max: 10 },
      { id: "post_leadership_roles", question: "Comfort with leadership roles", type: "scale", min: 1, max: 10 },
      { id: "post_safeguarding", question: "Knowledge of safeguarding principles", type: "scale", min: 1, max: 10 },
      { id: "post_community_issues", question: "Ability to engage in community issues", type: "scale", min: 1, max: 10 },
      { id: "post_gained", question: "What have you gained from this programme?", type: "textarea" },
      { id: "post_proud_of", question: "What are you most proud of?", type: "textarea" },
      { id: "post_continue_building", question: "What leadership skills do you want to continue building?", type: "textarea" }
    ],
    journalPrompt: "What legacy do I want to leave as a woman leading change — in my family, my community, and my future?"
  }
];

export function getModuleContent(weekNumber: number): ModuleContent | undefined {
  const module = moduleContent.find(m => m.weekNumber === weekNumber);
  if (module) {
    // Add session reflection to all modules
    return {
      ...module,
      sessionReflection: sessionReflectionQuestions
    };
  }
  return module;
}
