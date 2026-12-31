/**
 * Copy and media from https://www.saathihouse.org/women-leading-change (WLC 2026 alumni page).
 */
import heroImage from "@assets/wlc2026_alumni/hero.png";
import teamBannerImage from "@assets/wlc2026_alumni/team-banner.png";
import teamPortrait1 from "@assets/wlc2026_alumni/team-portrait-1.png";
import teamPortrait2 from "@assets/wlc2026_alumni/team-portrait-2.png";
import salmaYaqoobImage from "@assets/wlc2026_alumni/salma-yaqoob.jpg";
import month1Image from "@assets/wlc2026_alumni/month-1.png";
import month2Image from "@assets/wlc2026_alumni/month-2.jpg";
import month3Image from "@assets/wlc2026_alumni/month-3.jpg";
import month4Image from "@assets/wlc2026_alumni/month-4.jpg";
import gallery01 from "@assets/wlc2026_alumni/gallery-01.jpg";
import gallery02 from "@assets/wlc2026_alumni/gallery-02.jpg";
import gallery03 from "@assets/wlc2026_alumni/gallery-03.jpg";
import gallery04 from "@assets/wlc2026_alumni/gallery-04.jpg";
import comicReliefLogo from "@assets/wlc2026_alumni/comic-relief.png";

export const WLC_2026_EVALUATION_REPORT_PATH = "/documents/wlc-2026-evaluation-report.pdf";

export const alumni2026Content = {
  heroImage,
  intro:
    "The Women Leading Change Cohort is a 25-week leadership and empowerment programme supporting women to build confidence, strengthen their voices, and lead change in their communities.",
  about: {
    paragraphs: [
      "The Women Leading Change Cohort was a 25-week leadership and empowerment programme that supported women to build confidence, strengthen their voices, and lead change in their communities.",
      "Formerly known as Step Up to Democracy, the programme evolved to reflect a broader focus on leadership, storytelling, and public influence. The 2026 cohort launched on 8 January 2026 at the Birmingham Repertory Theatre, bringing together women who were committed to developing their skills and creating meaningful impact.",
      "Women Leading Change was designed to support women at different stages of their leadership journey. Across 25 weeks, participants took part in workshops, mentoring, and practical sessions that focused on:",
    ],
    focusAreas: [
      "Confidence and self-belief",
      "Public speaking and communication",
      "Storytelling for impact",
      "Leadership and civic engagement",
      "Building influence and visibility",
    ],
    closing:
      "The programme created a supportive space where women could learn, practise and grow together.",
  },
  programmeTeam: {
    bannerImage: teamBannerImage,
    portraits: [teamPortrait1, teamPortrait2] as const,
    members: [
      { name: "Tiffany Joseph", role: "Programme Manager" },
      { name: "Rita Semedo", role: "Programme Lead" },
      { name: "Talina Sultana", role: "Programme Officer" },
    ],
  },
  launchGuestSpeaker: {
    name: "Salma Yaqoob",
    role: "Former MP",
    image: salmaYaqoobImage,
    paragraphs: [
      "The programme featured guest speakers who brought lived experience and insight into leadership and public life.",
      "Our launch event welcomed Salma Yaqoob, former MP, who shared reflections on leadership, resilience, and driving change.",
    ],
  },
  monthlyUpdates: [
    {
      month: "Month 1",
      title: "Confidence-Building & Public Speaking",
      image: month1Image,
      paragraphs: [
        "The first month of the programme focused on developing confidence and finding participants' voices.",
        "Participants worked with:",
      ],
      bullets: [
        "Emb Hashmi: Award-winning journalist and TEDx speaker, who supported the cohort to develop storytelling for impact.",
        "Fateha Begum: Drama coach, who helped participants grow their confidence and presence in public speaking.",
      ],
      closing:
        "These sessions helped women communicate their ideas clearly, confidently, and authentically.",
    },
    {
      month: "Month 2",
      title: "Leadership styles & Leading in Action' Panel",
      image: month2Image,
      paragraphs: [
        "As we completed the second month of the Women Leading Change programme, our focus on leadership reached new heights. Throughout the month, participants explored diverse leadership styles, deepened their understanding of emotional intelligence, and developed their skills in conflict resolution.",
        "The month culminated in our inspiring ‘Leading in Action’ panel, where six phenomenal leaders from Birmingham shared their journeys. They discussed overcoming challenges, fostering collaboration, and the power of networking in leadership.",
      ],
    },
    {
      month: "Month 3",
      title: "Political Literacy & Local Democracy",
      image: month3Image,
      paragraphs: [
        "Participants visited Birmingham Council House, where they learnt about the city's political history and how local government operated. They also met Councillor Shabina Bano and observed a council meeting from the public gallery.",
        "Weekly sessions explored local democracy, the roles of councillors and MPs, elections and voting in the UK. The month also included a Mock Council Session, led by drama coach Fateha Begum, where participants role-played as council members, debated issues and developed their confidence in speaking, challenging and leading.",
      ],
    },
    {
      month: "Month 4",
      title: "Understanding Our Rights, Inspiring Change",
      image: month4Image,
      paragraphs: [
        "Participants explored the Equality Act, discrimination, safeguarding and inclusive leadership, developing a deeper understanding of their rights and responsibilities.",
        "A highlight was a visit to the Houses of Parliament, where they toured the House of Commons and House of Lords, watched MPs debate and took part in a Q&A with Ayoub Khan MP, discussing their own campaign ideas.",
      ],
    },
  ],
  learnMore: {
    heading: "Learn more about Women Leading Change",
    body: "To find out more about the values and vision behind Women Leading Change, visit our mission page",
    missionHref: "/mission",
  },
  comicRelief: {
    logo: comicReliefLogo,
    text: "Women Leading Change is proudly funded by Comic Relief, whose support helps us empower women to lead change in their communities and create lasting, positive impact.",
  },
  evaluationReportLabel: "Download: WLC 2026 Evaluation Report",
  galleryImages: [
    { src: gallery01, alt: "Women Leading Change programme session" },
    { src: gallery02, alt: "Women Leading Change cohort activity" },
    { src: gallery03, alt: "Women Leading Change workshop" },
    { src: gallery04, alt: "Women Leading Change group photo" },
    { src: month1Image, alt: "Month 1 programme highlight" },
    { src: month2Image, alt: "Month 2 programme highlight" },
    { src: month3Image, alt: "Month 3 programme highlight" },
    { src: month4Image, alt: "Month 4 programme highlight" },
    { src: teamBannerImage, alt: "Programme team" },
    { src: salmaYaqoobImage, alt: "Launch guest speaker Salma Yaqoob" },
  ],
} as const;