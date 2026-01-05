import type { ModuleContent } from "./schema";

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
    title: "Conflict Resolution & Decision-Making – Navigating Disagreements in Your Project and Community",
    tagline: "Conflict Resolution & Decision-Making",
    intention: "This week teaches you how to recognise different conflict styles, communicate clearly, and make decisions in a calm, confident way. These are essential skills for leading any project or community initiative.",
    whatILearned: [
      "The 5 conflict styles",
      "Your personal conflict response",
      "How to communicate assertively without aggression",
      "How to listen during disagreements",
      "Mediation techniques",
      "Decision-making tools",
      "How conflict resolution supports community leadership",
      "How conflict might appear in your advocacy project"
    ],
    leadershipGrowthQuestions: [
      { id: "conflict_style", question: "My Conflict Style (from quiz):", type: "checkbox", options: ["Avoiding", "Accommodating", "Competing", "Compromising", "Collaborating"] },
      { id: "style_helps_challenges", question: "Write how you think this helps or challenges you:", type: "textarea" },
      { id: "conflict_feels", question: "What conflict feels like for me (examples: anxiety, frustration, withdrawal, confidence, confusion):", type: "textarea" },
      { id: "stay_calm_strategies", question: "Strategies that help me stay calm in conflict:", type: "checkbox", options: ["Taking a breath", "Pausing before responding", "Staying factual", "Using 'I' statements", "Staying respectful", "Asking clarifying questions", "Listening first"] },
      { id: "mediation_learned", question: "What I learned from the mediation exercise:", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "disagreements", question: "What disagreements or challenges might come up around your issue?", type: "textarea" },
      { id: "who_disagree", question: "Who might disagree with your idea and why?", type: "textarea" },
      { id: "best_conflict_style", question: "What is the BEST conflict style to use for your project?", type: "checkbox", options: ["Avoiding", "Accommodating", "Competing", "Compromising", "Collaborating"] },
      { id: "why_style", question: "Why?", type: "textarea" },
      { id: "calm_response", question: "Prepare a calm response to potential disagreement using: 'I understand your concern… but what we're trying to do is…'", type: "textarea" },
      { id: "decision_needed", question: "Choose ONE decision you need to make about your project this week:", type: "checkbox", options: ["What issue to focus on", "Who to talk to next", "What your first action will be", "Which partner to approach", "How to explain your issue"] },
      { id: "decision_tool", question: "Which tool will you use?", type: "checkbox", options: ["2-minute quick decision", "Pros–Cons–Impact grid"] },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why this number?", type: "textarea" }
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
    title: "Ethical Dilemmas – Making Difficult Leadership Decisions for Your Project & Community",
    tagline: "Ethical Dilemmas",
    intention: "This week teaches you how to navigate grey areas, tough choices, and conflicting values — all very real parts of leading a community project. Strong leaders know how to make decisions that are fair, thoughtful, and aligned with their values. This session helps you understand how your values shape your project and your leadership style.",
    whatILearned: [
      "What an ethical dilemma is",
      "How decisions can involve conflicting values",
      "Why leadership requires reflection, not perfection",
      "How to balance fairness, compassion, safety, and honesty",
      "How to make decisions with limited information",
      "Different perspectives in ethical situations",
      "How ethical dilemmas relate to your community issue"
    ],
    leadershipGrowthQuestions: [
      { id: "values_guide", question: "What values guide my leadership? (Circle or write your top 3)", type: "checkbox", options: ["Respect", "Compassion", "Honesty", "Fairness", "Courage", "Responsibility", "Community", "Inclusion", "Integrity", "Justice", "Kindness", "Boundaries"] },
      { id: "why_values", question: "Why did you choose these values?", type: "textarea" },
      { id: "dilemmas_stood_out", question: "What ethical dilemmas stood out to me today?", type: "textarea" },
      { id: "make_decisions", question: "How do I usually make decisions during difficult situations?", type: "checkbox", options: ["I listen first", "I avoid conflict", "I go with my instincts", "I ask others for advice", "I think about long-term impact", "I focus on fairness", "I focus on protecting others", "I freeze or feel unsure", "I act quickly"] },
      { id: "learned_about_self", question: "What did I learn about myself during today's dilemmas?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "ethical_dilemmas", question: "What ethical dilemmas could appear in MY issue?", type: "textarea" },
      { id: "values_guide_dilemmas", question: "Which of my values will guide me through these dilemmas? (Choose 1-3)", type: "textarea" },
      { id: "ethical_challenge_others", question: "Could any part of my project create an ethical challenge for others?", type: "textarea" },
      { id: "dilemma_response", question: "Choose one dilemma and write how you would respond:", type: "textarea" },
      { id: "ethical_boundary", question: "What is ONE ethical boundary I commit to in my project?", type: "textarea" },
      { id: "confidence_check", question: "Confidence Check-In for My Project:", type: "scale", min: 0, max: 10 },
      { id: "why_confidence", question: "Why?", type: "textarea" }
    ],
    journalPrompt: "What kind of leader am I becoming — and how do my values shape that?"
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
    title: "Grassroots Leadership, Advocacy Skills & Guest Speaker Session",
    tagline: "Grassroots Leadership in Action",
    intention: "This week gives you a real-life example of community leadership in action. You heard from a grassroots leader, learned practical advocacy tools, and deepened your understanding of how change happens at the community level. This session was designed to feel inspiring, practical, and empowering.",
    whatILearned: [
      "Learned from the lived experience of a grassroots leader",
      "How community campaigns grow from idea to action",
      "Key advocacy communication skills",
      "How to influence decision-makers",
      "Story-based advocacy techniques",
      "How to make a clear and confident 'ask'",
      "Elevator pitch development"
    ],
    leadershipGrowthQuestions: [
      { id: "inspired_today", question: "What inspired you today from the guest speaker's story?", type: "textarea" },
      { id: "biggest_challenge", question: "What was the biggest challenge the speaker faced, and how did they overcome it?", type: "textarea" },
      { id: "skills_strengthen", question: "What skills do you want to strengthen next?", type: "checkbox", options: ["Story-based advocacy", "Making a clear ask", "Influence mapping", "Elevator pitch", "Public speaking", "Building partnerships", "Confidence"] },
      { id: "action_this_week", question: "What is one action you will take this week based on what you learned?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "elevator_pitch_issue", question: "Elevator Pitch - The issue is:", type: "textarea" },
      { id: "elevator_pitch_affects", question: "Elevator Pitch - It affects:", type: "textarea" },
      { id: "elevator_pitch_change", question: "Elevator Pitch - The change we want is:", type: "textarea" },
      { id: "elevator_pitch_ask", question: "Elevator Pitch - We're asking you to:", type: "textarea" },
      { id: "pitch_feedback", question: "What feedback did you receive from practising your pitch?", type: "textarea" },
      { id: "decision_maker", question: "Who is a decision-maker you could approach with your pitch?", type: "textarea" }
    ],
    journalPrompt: "What did I learn from today's grassroots leader that I will carry into my own advocacy work?"
  },
  {
    weekNumber: 21,
    title: "Independent Project Week (Work From Home)",
    tagline: "Refine Your Advocacy Project",
    intention: "This week is intentionally flexible. It gives you protected time to refine your advocacy project, complete worksheets, prepare presentations, and strengthen your campaign plans. This week should feel empowering, achievable, and supportive.",
    whatILearned: [
      "How to refine and finalise your advocacy project idea",
      "Completing SMART goals, stakeholder map, and campaign draft",
      "Identifying next steps for Week 22 presentations",
      "Building confidence in your project direction",
      "Seeking support through optional mentoring"
    ],
    leadershipGrowthQuestions: [
      { id: "project_strong", question: "What part of your project feels strong already?", type: "textarea" },
      { id: "project_unclear", question: "What part feels unclear or needs more work?", type: "textarea" },
      { id: "support_needed", question: "What support do you need to complete your project?", type: "checkbox", options: ["Feedback on SMART goals", "Help with stakeholder mapping", "Practice for presentation", "Clarity on my ask", "Confidence building", "Time management", "None - I feel ready"] },
      { id: "confidence_check", question: "Rate your confidence about your project this week:", type: "scale", min: 0, max: 10 }
    ],
    advocacyProjectQuestions: [
      { id: "problem_statement", question: "Task 1 - Write a clear problem statement:", type: "textarea" },
      { id: "smart_goal_final", question: "Task 2 - Finalise your SMART goal (clear, achievable, time-bound, measurable):", type: "textarea" },
      { id: "stakeholder_allies", question: "Task 3 - Stakeholder Map - Allies:", type: "textarea" },
      { id: "stakeholder_decision_makers", question: "Task 3 - Stakeholder Map - Decision-makers:", type: "textarea" },
      { id: "stakeholder_partners", question: "Task 3 - Stakeholder Map - Partners:", type: "textarea" },
      { id: "stakeholder_community", question: "Task 3 - Stakeholder Map - Community voices:", type: "textarea" },
      { id: "action_1", question: "Task 4 - First 3 Actions - Action 1:", type: "textarea" },
      { id: "action_2", question: "Task 4 - First 3 Actions - Action 2:", type: "textarea" },
      { id: "action_3", question: "Task 4 - First 3 Actions - Action 3:", type: "textarea" },
      { id: "presentation_outline", question: "Task 5 - Draft your 5-minute presentation outline:", type: "textarea" }
    ],
    journalPrompt: "What commitment am I making to myself to complete this project with clarity and confidence?"
  },
  {
    weekNumber: 22,
    title: "Advocacy Project Presentations",
    tagline: "Your Leadership Milestone",
    intention: "This is one of the most powerful and emotional sessions in the programme. You presented your advocacy project - the result of 5 months of confidence-building, leadership training, and personal growth. This week should feel like a leadership milestone - a celebration of your voice, growth, and courage.",
    whatILearned: [
      "How to deliver a confident public speaking presentation",
      "How to showcase your advocacy project clearly",
      "How to receive constructive, empowering feedback",
      "Building pride in your progress",
      "Strengthening communication and leadership identity"
    ],
    leadershipGrowthQuestions: [
      { id: "presenting_learned", question: "What did presenting your project teach you about your voice?", type: "textarea" },
      { id: "presenting_felt", question: "How did it feel to present your project?", type: "textarea" },
      { id: "feedback_received", question: "What positive feedback did you receive?", type: "textarea" },
      { id: "learned_from_others", question: "What did you learn from listening to others present?", type: "textarea" },
      { id: "proudest_moment", question: "What was your proudest moment today?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "presentation_issue", question: "Your Presentation - The issue you presented:", type: "textarea" },
      { id: "presentation_affects", question: "Your Presentation - Who it affects:", type: "textarea" },
      { id: "presentation_matters", question: "Your Presentation - Why it matters:", type: "textarea" },
      { id: "presentation_goal", question: "Your Presentation - Your SMART goal:", type: "textarea" },
      { id: "presentation_partners", question: "Your Presentation - Your partners and stakeholders:", type: "textarea" },
      { id: "presentation_actions", question: "Your Presentation - Your planned actions:", type: "textarea" },
      { id: "next_steps", question: "What are your next steps after the presentation?", type: "textarea" }
    ],
    journalPrompt: "What did presenting my project teach me about my voice and leadership potential?"
  },
  {
    weekNumber: 23,
    title: "Personal Development Planning (PDP)",
    tagline: "Your Leadership Pathway",
    intention: "This week helps you reflect on your leadership journey, identify future goals, and build a realistic Personal Development Plan (PDP). This session should feel reflective, empowering, and forward-looking - helping you recognise how far you've come and where you want to go.",
    whatILearned: [
      "How to reflect on personal growth and leadership strengths",
      "How to identify future leadership ambitions",
      "How to create a Personal Development Plan",
      "How to set long-term goals",
      "How to recognise support systems and opportunities",
      "Strengthening your leadership identity"
    ],
    leadershipGrowthQuestions: [
      { id: "skills_gained", question: "What skills have you gained during this programme?", type: "textarea" },
      { id: "most_proud", question: "What are you most proud of?", type: "textarea" },
      { id: "barriers_overcome", question: "What barriers have you overcome?", type: "textarea" },
      { id: "feedback_received_pdp", question: "What feedback have you received during the programme?", type: "textarea" },
      { id: "leader_become", question: "What kind of leader have you become?", type: "textarea" },
      { id: "belief_to_carry", question: "What belief about yourself do you want to carry into your future leadership?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "pdp_strengths", question: "PDP Section - My Leadership Strengths:", type: "textarea" },
      { id: "pdp_vision", question: "PDP Section - My Long-Term Vision:", type: "textarea" },
      { id: "pdp_1year_goals", question: "PDP Section - My 1-Year Goals:", type: "textarea" },
      { id: "pdp_skills_develop", question: "PDP Section - Skills I Want to Develop:", type: "textarea" },
      { id: "pdp_opportunities", question: "PDP Section - Opportunities I Want to Explore:", type: "textarea" },
      { id: "pdp_network", question: "PDP Section - My Leadership Network:", type: "textarea" },
      { id: "pdp_first_3_actions", question: "PDP Section - My First 3 Actions (starting this month):", type: "textarea" },
      { id: "pdp_support_needed", question: "PDP Section - Support I Need:", type: "textarea" },
      { id: "roles_want", question: "What roles do you want in the future?", type: "checkbox", options: ["Councillor", "Board member", "Campaigner", "Community leader", "Charity trustee", "Volunteer coordinator", "Mentor", "Public speaker", "Other"] }
    ],
    journalPrompt: "What belief about myself do I want to carry into my future leadership?"
  },
  {
    weekNumber: 24,
    title: "Networking Event with Councillors, MPs & Local Organisations",
    tagline: "Building Your Leadership Network",
    intention: "This is one of the most important professional development sessions of the entire programme. You practised real networking with leaders, officers, and community organisations - building confidence and opening doors. This session should feel welcoming, professional, empowering, and like a launchpad for future leadership roles.",
    whatILearned: [
      "How to practise confident networking with real decision-makers",
      "How to introduce yourself professionally",
      "How to share your advocacy project clearly",
      "How to build meaningful relationships",
      "Strengthening communication and confidence",
      "Expanding your leadership network"
    ],
    leadershipGrowthQuestions: [
      { id: "who_connected", question: "Who did you connect with at the networking event?", type: "textarea" },
      { id: "what_learned_networking", question: "What did you learn from networking?", type: "textarea" },
      { id: "networking_skill_used", question: "What networking skill did you use today?", type: "checkbox", options: ["Introducing myself confidently", "Asking meaningful questions", "Active listening", "Sharing my advocacy project", "Exchanging contact details", "Following up after the event"] },
      { id: "opportunities_opened", question: "What opportunities opened for you through networking?", type: "textarea" },
      { id: "networking_confidence", question: "Rate your confidence in networking after today:", type: "scale", min: 0, max: 10 }
    ],
    advocacyProjectQuestions: [
      { id: "contacts_made", question: "List the contacts you made at the event:", type: "textarea" },
      { id: "follow_up_actions", question: "What follow-up actions will you take with your new contacts?", type: "textarea" },
      { id: "advice_received", question: "What advice did you receive from decision-makers?", type: "textarea" },
      { id: "project_shared", question: "How did you share your advocacy project with others?", type: "textarea" },
      { id: "next_networking_steps", question: "What are your next steps for building your leadership network?", type: "textarea" }
    ],
    journalPrompt: "What did this networking experience teach me about my leadership potential?"
  },
  {
    weekNumber: 25,
    title: "Celebration, Certificates & Alumni Network Launch",
    tagline: "Graduation & New Beginnings",
    intention: "This is your graduation ceremony - the final week of the Women Leading Change Programme! This session is designed to feel emotional, empowering, proud, joyful, reflective, and connected. It is a space to honour your journey, celebrate your growth, and reinforce that this is not an ending - it is a beginning.",
    whatILearned: [
      "How to celebrate your leadership growth",
      "Reflecting on your 6-month transformation",
      "Strengthening group connection and sisterhood",
      "Understanding opportunities after the programme",
      "Joining the Women Leading Change Alumni Network",
      "Receiving your certificate of completion"
    ],
    leadershipGrowthQuestions: [
      { id: "biggest_growth", question: "What was your biggest moment of growth in the last 6 months?", type: "textarea" },
      { id: "fear_overcame", question: "What fear did you overcome?", type: "textarea" },
      { id: "learned_about_leadership", question: "What did you learn about your leadership?", type: "textarea" },
      { id: "surprised_about_self", question: "What surprised you about yourself?", type: "textarea" },
      { id: "proudest_of", question: "What are you proudest of?", type: "textarea" },
      { id: "word_describes_feeling", question: "What is one word that describes how you feel today?", type: "textarea" }
    ],
    advocacyProjectQuestions: [
      { id: "commitment_as_leader", question: "What commitment do you want to make to yourself as a leader this year?", type: "textarea" },
      { id: "alumni_involvement", question: "How do you want to stay involved with the Alumni Network?", type: "checkbox", options: ["WhatsApp/Email group", "Future leadership workshops", "Volunteer opportunities", "Mentoring new participants", "Speaking at future events", "Supporting advocacy campaigns", "Attending networking events"] },
      { id: "future_leadership_goals", question: "What are your future leadership goals beyond this programme?", type: "textarea" },
      { id: "message_to_future_self", question: "Write a message to your future self about your leadership journey:", type: "textarea" }
    ],
    journalPrompt: "What commitment do I want to make to myself as a leader this year, and how will I carry this sisterhood forward?"
  }
];

export function getModuleContent(weekNumber: number): ModuleContent | undefined {
  return moduleContent.find(m => m.weekNumber === weekNumber);
}
