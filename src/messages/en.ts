import type { Messages } from "@/messages/tr";

export const en: Messages = {
  meta: {
    title: "Ahmet Danişmant — Portfolio",
    description:
      "Management Information Systems student at Boğaziçi University. Projects built with React and TypeScript, plus an assistant that answers from the CV data.",
  },
  common: {
    language: "Language",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    skipToContent: "Skip to content",
  },
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    assistant: "Assistant",
  },
  hero: {
    eyebrow: "Portfolio",
    ctaAsk: "Ask the assistant",
    ctaGithub: "GitHub",
    ctaLinkedin: "LinkedIn",
    factsTitle: "At a glance",
    factLocation: "Location",
    factEducation: "Education",
    factLanguages: "Languages",
    scroll: "Scroll",
  },
  sections: {
    aboutKicker: "01 — About",
    aboutTitle: "A short introduction",
    nowTitle: "Right now",
    projectsKicker: "02 — Projects",
    projectsTitle: "What I have been building",
    projectsNote:
      "Two applications I built while learning. The repositories will be shared here once they are ready.",
    skillsKicker: "03 — Skills",
    skillsTitle: "Tools I work with",
    journeyTitle: "Learning path",
    journeyNote: "The order that leads from C# fundamentals to building interfaces with React.",
    assistantKicker: "04 — Assistant",
    assistantTitle: "Explore the CV by asking",
    assistantNote:
      "The assistant below answers using only the CV data on this site.",
  },
  chat: {
    title: "CV Assistant",
    greeting:
      "Hello. You can ask about Ahmet's education, projects, and skills.",
    placeholder: "Ask something about Ahmet…",
    send: "Send",
    thinking: "Preparing an answer",
    error: "The answer could not be retrieved. Please try again in a moment.",
    limit: "Too many requests. Please try again in a few minutes.",
    suggested: [
      "What does he know?",
      "Tell me about his projects",
      "What is he studying?",
      "Is there any contact info?",
    ],
    disclaimer: "Answers are based only on the CV data.",
  },
  project: {
    personal: "Personal project",
    stack: "Stack",
  },
  journey: [
    { name: "C#", note: "Programming foundations" },
    { name: "JavaScript", note: "Moving to the web" },
    { name: "TypeScript", note: "Type safety" },
    { name: "React", note: "Building interfaces" },
  ],
  footer: {
    madeWith: "Built with Next.js and deployed on Render.",
    rights: "© 2026 Ahmet Danişmant",
    backToTop: "Back to top",
  },
};
