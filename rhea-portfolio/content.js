// ─────────────────────────────────────────────────────────────
//  Edit this file to update the site. No build step needed.
//  Source: "Rhea Final Psychiatry CV.pdf" + her "Rhea Knowledge Translation" Drive folder.
// ─────────────────────────────────────────────────────────────

window.SITE = {
  name: "Rhea Xinxo",
  tagline: "MD Candidate 2027 · McMaster University",
  photo: "assets/headshot.jpg", // add a headshot here; initials show until then
  email: "rhea.xinxo@medportal.ca",
  linkedin: "https://www.linkedin.com/in/rheaxinxo/",
  cv: "", // e.g. "files/CV.pdf" (leave "" to hide)

  // Short bio paragraphs, drawn from the CV. Rewrite in Rhea's own voice.
  about: [
    "I'm a medical student at McMaster's Michael G. DeGroote School of Medicine (MD 2027), applying to the 2027 CaRMS R-1 match. Before medicine I completed an Honours BSc in Neuroscience at McGill, with research on childhood adversity and suicide, and on reinforcement learning after chronic cocaine exposure.",
    "Since 2021 I've made educational resources (infographics, videos and podcasts) that take research and clinical information to the people who need it: students, patients, newcomers and their care providers. This page collects that work.",
  ],

  // Podcast episodes. file: audio in files/podcast/
  podcastsIntro:
    "Knowledge translation for the Walk the Talk Toolkit (Dr. Myra Piat, McGill, 2024), a project supporting recovery-oriented mental health care. I synthesized the research, wrote the interview questions, interviewed the researchers, and scripted, narrated and edited both episodes.",
  podcasts: [
    {
      title: "Understanding the Impact of Mental Health Recovery Innovations",
      episode: "Episode 1",
      length: "17 min",
      file: "files/podcast/ep1.m4a",
    },
    {
      title: "Lessons from Adapting Walk the Talk for Diverse Communities",
      episode: "Episode 2",
      length: "20 min",
      file: "files/podcast/ep2.m4a",
    },
  ],

  // YouTube videos. Paste any YouTube link (watch, youtu.be, shorts) or a bare video ID.
  videos: [
    {
      url: "https://www.youtube.com/watch?v=pIecQAKXjoY",
      title: "UNisOn: A Motor Imagery Controlled Multiplayer Card Game",
      source: "McGill NeuroTech",
      note: "A brain-computer interface that lets people with severe motor impairments play a multiplayer card game. As data collection co-lead, I designed the EEG protocols and led the team that recorded the neural signals.",
    },
  ],

  // Visual learning resources, grouped. image: thumbnail in assets/resources/ · link: PDF in files/ or any URL
  resourceGroups: [
    {
      title: "Clinical",
      items: [
        {
          title: "Wells' Criteria for Pulmonary Embolism",
          image: "assets/resources/wells-criteria.jpg",
          link: "files/wells-criteria.pdf",
          tag: "Award winner · 2026",
          note: "Best emergency medicine infographic, clerkship CDR. When to apply Wells' criteria and how to read the score.",
        },
        {
          title: "Caring for Yourself After a Mastectomy",
          image: "assets/resources/caring-for-yourself-after-mastectomy.jpg",
          link: "files/caring-for-yourself-after-mastectomy.pdf",
          tag: "Patient handout",
          note: "Incision care and scar healing after mastectomy, with attention to mood and body image.",
        },
      ],
    },
    {
      title: "Newcomer Health",
      items: [
        {
          title: "Breaking Barriers: Mental Health Care for Newcomers",
          image: "assets/resources/mental-health-care-for-newcomers.jpg",
          link: "files/mental-health-care-for-newcomers.pdf",
          tag: "For providers",
          note: "Stigma, cultural concepts of distress, and practical strategies for culturally safe care.",
        },
        {
          title: "Chronic Pain in Newcomers",
          image: "assets/resources/chronic-pain-in-newcomers.jpg",
          link: "files/chronic-pain-in-newcomers.pdf",
          tag: "For providers",
          note: "Prevalence, risk factors and daily impact of chronic pain among immigrants and refugees.",
        },
      ],
    },
    {
      title: "Academic Skills",
      note: "Made for McGill Teaching and Learning Services and published to the McGill website.",
      items: [
        {
          title: "Sleep and Learning",
          image: "assets/resources/sleep-and-learning.jpg",
          link: "files/sleep-and-learning.pdf",
          tag: "Infographic · 2023",
          note: "How sleep supports memory, and habits for a full night's rest.",
        },
        {
          title: "Exercise and Learning",
          image: "assets/resources/exercise-and-learning.jpg",
          link: "files/exercise-and-learning.pdf",
          tag: "Infographic · 2023",
          note: "How exercise drives the brain changes behind memory and attention.",
        },
        {
          title: "Learning from Lecture Recordings",
          image: "assets/resources/learning-from-lecture-recordings.jpg",
          link: "files/learning-from-lecture-recordings.pdf",
          tag: "Infographic · 2023",
          note: "Using recorded lectures actively rather than passively.",
        },
        {
          title: "Time-Task Estimation",
          image: "assets/resources/time-management.jpg",
          link: "files/time-management.pdf",
          tag: "Infographic · 2022",
          note: "The planning fallacy and how to estimate how long tasks will take.",
        },
        {
          title: "Using a Time Diary",
          image: "assets/resources/time-diary.jpg",
          link: "files/time-diary.pdf",
          tag: "Worksheet · 2022",
          note: "Logging a day to see where time actually goes.",
        },
      ],
    },
  ],

  // Personal interests (from the CV). Keep each to one line.
  interests: [
    ["Climbing", "Indoor bouldering and top rope; outdoor trad climbing is next."],
    ["Crochet & embroidery", "Learned from my grandmother during childhood summers in Albania."],
    ["Watercolour", "Painting whatever scene is in front of me, and making gifts for loved ones."],
    ["Travel & camping", "Solo through Ireland; most recently hiking the Spanish Pyrenees."],
    ["Reading & journaling", "Favourites include Tuesdays with Morrie and The Goldfinch."],
    ["Languages", "English and Albanian (native), French (working proficiency)."],
  ],
};
