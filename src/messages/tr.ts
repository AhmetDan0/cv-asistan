export type Messages = {
  meta: { title: string; description: string };
  common: {
    language: string;
    themeToLight: string;
    themeToDark: string;
    skipToContent: string;
  };
  nav: { about: string; projects: string; skills: string; assistant: string };
  hero: {
    eyebrow: string;
    ctaAsk: string;
    ctaGithub: string;
    ctaLinkedin: string;
    factsTitle: string;
    factLocation: string;
    factEducation: string;
    factLanguages: string;
    scroll: string;
  };
  sections: {
    aboutKicker: string;
    aboutTitle: string;
    nowTitle: string;
    projectsKicker: string;
    projectsTitle: string;
    projectsNote: string;
    skillsKicker: string;
    skillsTitle: string;
    journeyTitle: string;
    journeyNote: string;
    assistantKicker: string;
    assistantTitle: string;
    assistantNote: string;
  };
  chat: {
    title: string;
    greeting: string;
    placeholder: string;
    send: string;
    thinking: string;
    error: string;
    limit: string;
    suggested: string[];
    disclaimer: string;
  };
  project: { personal: string; stack: string };
  journey: { name: string; note: string }[];
  footer: { madeWith: string; rights: string; backToTop: string };
};

export const tr: Messages = {
  meta: {
    title: "Ahmet Danişmant — Portfolyo",
    description:
      "Boğaziçi Üniversitesi Yönetim Bilişim Sistemleri öğrencisi. React ve TypeScript ile geliştirdiği projeler ve CV verisiyle yanıt veren bir asistan.",
  },
  common: {
    language: "Dil",
    themeToLight: "Aydınlık temaya geç",
    themeToDark: "Karanlık temaya geç",
    skipToContent: "İçeriğe geç",
  },
  nav: {
    about: "Hakkımda",
    projects: "Projeler",
    skills: "Yetenekler",
    assistant: "Asistan",
  },
  hero: {
    eyebrow: "Portfolyo",
    ctaAsk: "Asistana sor",
    ctaGithub: "GitHub",
    ctaLinkedin: "LinkedIn",
    factsTitle: "Künye",
    factLocation: "Konum",
    factEducation: "Eğitim",
    factLanguages: "Diller",
    scroll: "Kaydır",
  },
  sections: {
    aboutKicker: "01 — Hakkımda",
    aboutTitle: "Kısa bir tanıtım",
    nowTitle: "Şu an",
    projectsKicker: "02 — Projeler",
    projectsTitle: "Üzerinde çalıştıklarım",
    projectsNote:
      "Öğrenirken geliştirdiğim iki uygulama. Kod depoları hazır olduğunda buradan paylaşılacak.",
    skillsKicker: "03 — Yetenekler",
    skillsTitle: "Kullandığım araçlar",
    journeyTitle: "Öğrenme yolculuğu",
    journeyNote: "C# temelinden React ile arayüz geliştirmeye uzanan sıra.",
    assistantKicker: "04 — Asistan",
    assistantTitle: "CV'yi konuşarak keşfet",
    assistantNote:
      "Aşağıdaki asistan yalnızca bu sitedeki CV verisini kullanarak yanıt verir.",
  },
  chat: {
    title: "CV Asistanı",
    greeting:
      "Merhaba. Ahmet'in eğitimi, projeleri ve yetenekleri hakkında soru sorabilirsiniz.",
    placeholder: "Ahmet hakkında bir şey sor…",
    send: "Gönder",
    thinking: "Yanıt hazırlanıyor",
    error: "Yanıt alınamadı. Lütfen birkaç saniye sonra tekrar deneyin.",
    limit: "Çok fazla istek gönderildi. Lütfen birkaç dakika sonra tekrar deneyin.",
    suggested: [
      "Neler biliyor?",
      "Projelerini anlat",
      "Hangi bölümde okuyor?",
      "İletişim bilgisi var mı?",
    ],
    disclaimer: "Yanıtlar yalnızca CV verisine dayanır.",
  },
  project: {
    personal: "Kişisel proje",
    stack: "Teknolojiler",
  },
  journey: [
    { name: "C#", note: "Programlama temeli" },
    { name: "JavaScript", note: "Web'e geçiş" },
    { name: "TypeScript", note: "Tip güvenliği" },
    { name: "React", note: "Arayüz geliştirme" },
  ],
  footer: {
    madeWith: "Next.js ile geliştirildi, Render üzerinde yayınlanıyor.",
    rights: "© 2026 Ahmet Danişmant",
    backToTop: "Başa dön",
  },
};
