/**
 * UI strings for both site languages.
 *
 * Polish is the default language and lives at the root URLs.
 * English lives under `/en/`. Add every new UI string to both
 * dictionaries: the `satisfies` check fails the type check if a key
 * is missing in English.
 */

export const languages = {
  pl: "Polski",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "pl";

const pl = {
  "meta.title": "Michalina Graczyk | Engineering Manager",
  "meta.description":
    "Michalina Graczyk - Engineering Manager w InPost | QA & Test Automation Strategy | AI-driven Testing | LLM Evaluation | Mobile QA",
  "meta.skipLink": "Przejdź do głównej treści",
  "meta.dateLocale": "pl-PL",
  "meta.ogLocale": "pl_PL",
  "meta.schemaLocale": "pl-PL",

  "nav.about": "O mnie",
  "nav.offers": "Oferta",
  "nav.contact": "Kontakt",
  "nav.cv": "CV",
  "nav.blog": "Blog",
  "lang.label": "Język / Language",
  "lang.switchTo": "Switch to English",
  "theme.toDark": "Przełącz na tryb ciemny",
  "theme.toLight": "Przełącz na tryb jasny",
  backToTop: "back to top button",

  "hero.greeting": "Cześć! Jestem",
  "hero.headline":
    ", Engineering Manager specjalizująca się w strategii jakości i testowania z AI.",
  "hero.cta": "Sprawdź, jak mogę pomóc",
  "hero.imgAlt": "Coding girl",

  "about.title": "O mnie",
  "about.photoAlt": "Zdjęcie profilowe",
  "about.p1":
    "Z tej strony Michalina, Engineering Manager z ponad 10-letnim doświadczeniem w IT. Moja droga zawodowa prowadziła od testera manualnego, przez automatyzację testów, aż do zarządzania zespołami inżynieryjnymi. Obecnie pracuję jako Engineering Manager w InPost.",
  "about.p2":
    "Odpowiadam za rozwój strategii jakości i testów w organizacji. Tworzę dedykowane plany testów dla zespołów produktowych oraz wdrażam automatyzację testów w procesie SDLC. Współtworzę inicjatywy w obszarze LLM-as-a-judge do oceny odpowiedzi modeli AI.",
  "about.p3":
    "Skupiam się na innowacyjnych podejściach do testowania, łącząc klasyczne metody z wykorzystaniem sztucznej inteligencji. Jestem pasjonatką efektywnej komunikacji i mentoringu, pomagającą innym w rozwoju kariery w IT.",
  "about.p4": "Zapraszam do kontaktu!",

  "media.title": "Usłyszysz mnie też w",
  "media.subtitle": "Wideo i podcasty o testowaniu, AI i jakości",

  "social.title": "Co mówią inni",
  "social.mentoring": "🎓 Mentoring",
  "social.collaboration": "🤝 Collaboration",

  "offers.title": "Oferta",
  "offers.introBefore":
    "Pomagam układać jakość w zespołach, które rosną szybciej niż ich proces testowania - i towarzyszę inżynierom, którzy chcą świadomie poruszać się w QA napędzanym przez AI. Jeśli żaden z formatów nie pasuje, materiały publikuję na",
  "offers.introBlog": "blogu",
  "offers.introAnd": "oraz w",
  "offers.introNewsletter": "newsletterze",
  "offers.teamHeading": "Dla zespołów i firm",
  "offers.teamLead":
    "Praca z organizacją: audyt procesu jakości i szkolenia dla zespołu. Rozliczenie B2B, praca w Waszym środowisku.",
  "offers.individualHeading": "Dla osób indywidualnych",
  "offers.individualLead":
    "Praca 1:1 nad Twoją karierą, architekturą testów i codziennym wykorzystaniem AI.",
  "offers.cardAria": "Zobacz ofertę:",
  "offers.cardAriaFallback": "Zobacz szczegóły oferty",
  "offers.waitlist": "Waitlista",
  "offers.back": "Wróć do oferty",
  "offers.all": "Zobacz wszystkie usługi",
  "offers.soldOutAria":
    "Status oferty: brak wolnych miejsc - zapisy na listę oczekujących",
  "offers.soldOut": "Brak wolnych miejsc",
  "offers.waitlistHeading": "Zapisz się na listę oczekujących",
  "offers.waitlistText":
    "Pracuję w modelu kameralnym - obecnie wszystkie miejsca są zajęte. Zostaw kontakt, a dam Ci znać jako pierwszej/pierwszemu, gdy zwolni się slot.",
  "offers.waitlistCta": "Dołącz do waitlisty",
  "offers.interested": "Zainteresowany/a?",
  "offers.interestedText":
    "Umów bezpłatną 15-minutową rozmowę, podczas której omówimy Twoje potrzeby.",
  "offers.waitlistSubject": "Waitlista",
  "offers.waitlistBody":
    "Cześć Michalino,\n\nchciał(a)bym dołączyć do listy oczekujących na: {title}.\n\nKrótko o mnie / czego szukam:\n\n",

  "contact.title": "Kontakt",
  "contact.email": "Napisz maila",
  "contact.booking": "Umów spotkanie",
  "contact.socialAria": "Odwiedź mój profil na",

  "newsletter.title": "Miej oko na nowości z LLM i QA! 🚀",
  "newsletter.text":
    "Praktycznie o testowaniu, procesach QA i nowoczesnej strategii jakości. Bez lania wody - dla testerów i liderów, którzy chcą „umieć w jakość”.",
  "newsletter.emailLabel": "Adres e-mail",
  "newsletter.placeholder": "Twój e-mail...",
  "newsletter.submit": "Zapisuję się!",
  "newsletter.consent":
    "Dołączając, zgadzasz się na otrzymywanie newsów ode mnie. Możesz się wypisać w każdej chwili.",

  "consent.aria": "Zgoda na analitykę",
  "consent.text": "Używamy analityki, aby ulepszać tę stronę.",
  "consent.reject": "Odrzuć",
  "consent.accept": "Akceptuję",

  "footer.copyright": "All rights reserved. Made by",
  "footer.theme": "Theme created by",
  "footer.assets": "& assets designed by",
  "footer.cookieSettings": "Ustawienia analityki",

  "blog.metaTitle": "Blog | Michalina Graczyk",
  "blog.metaDescription":
    "Artykuły o LLM Evaluation, AI Testing, Mobile QA i quality engineering. Praktyczne porady i przemyślenia lidera QA.",
  "blog.rssTitle": "Michalina Graczyk - Blog",
  "blog.empty": "Wkrótce pojawią się nowe artykuły. Zapraszam wkrótce!",
  "blog.readMore": "Czytaj więcej",
  "blog.latestTitle": "Z bloga",
  "blog.latestSubtitle": "Najnowsze wpisy o jakości, testach i LLM-ach",
  "blog.viewAll": "Wszystkie wpisy",
  "blog.back": "Wróć do bloga",
  "blog.allArticles": "Zobacz wszystkie artykuły",
  "blog.readingTime": "min czytania",
  "blog.postPl": "Wpis po polsku",
  "blog.postEn": "Post in English",
  "blog.devtoTitle": "Ten artykuł został również opublikowany na DEV.to",
  "blog.devtoText": "Dołącz do dyskusji, zostaw komentarz lub reakcję!",
  "blog.devtoCta": "Czytaj i dyskutuj na DEV.to",
  "blog.translatedNote": "Ten wpis jest tłumaczeniem.",
  "blog.translatedLink": "Zobacz oryginał",

  "cv.metaTitle": "CV | Michalina Graczyk - Engineering Manager",
  "cv.metaDescription":
    "CV i doświadczenie zawodowe. Engineering Manager z ponad 10-letnim doświadczeniem w IT, specjalizująca się w QA, Test Automation i AI-driven Testing.",
  "cv.about": "O mnie",
  "cv.experience": "Doświadczenie",
  "cv.education": "Edukacja",
  "cv.certifications": "Certyfikaty",
  "cv.talks": "Wystąpienia",
  "cv.publications": "Publikacje",
  "cv.host": "Prowadzący:",
};

const en = {
  "meta.title": "Michalina Graczyk | Engineering Manager",
  "meta.description":
    "Michalina Graczyk - Engineering Manager at InPost | QA & Test Automation Strategy | AI-driven Testing | LLM Evaluation | Mobile QA",
  "meta.skipLink": "Skip to main content",
  "meta.dateLocale": "en-GB",
  "meta.ogLocale": "en_US",
  "meta.schemaLocale": "en-US",

  "nav.about": "About",
  "nav.offers": "Services",
  "nav.contact": "Contact",
  "nav.cv": "CV",
  "nav.blog": "Blog",
  "lang.label": "Language / Język",
  "lang.switchTo": "Przełącz na polski",
  "theme.toDark": "Switch to dark mode",
  "theme.toLight": "Switch to light mode",
  backToTop: "back to top button",

  "hero.greeting": "Hi! I'm",
  "hero.headline":
    ", an Engineering Manager who specializes in quality strategy and AI-driven testing.",
  "hero.cta": "See how I can help",
  "hero.imgAlt": "Girl at a computer",

  "about.title": "About me",
  "about.photoAlt": "Profile photo",
  "about.p1":
    "Hi, I'm Michalina, an Engineering Manager with more than 10 years of experience in IT. My career path went from manual tester, through test automation, to managing engineering teams. Today I work as an Engineering Manager at InPost.",
  "about.p2":
    "I am responsible for the quality and testing strategy in the organization. I create dedicated test plans for product teams and bring test automation into the SDLC. I co-create LLM-as-a-judge initiatives that evaluate the answers of AI models.",
  "about.p3":
    "I focus on innovative approaches to testing that combine classic methods with artificial intelligence. I am passionate about effective communication and mentoring, and I help others grow their careers in IT.",
  "about.p4": "Feel free to get in touch!",

  "media.title": "You can also hear me on",
  "media.subtitle":
    "Videos and podcasts about testing, AI and quality (in Polish)",

  "social.title": "What others say",
  "social.mentoring": "🎓 Mentoring",
  "social.collaboration": "🤝 Collaboration",

  "offers.title": "Services",
  "offers.introBefore":
    "I help teams that grow faster than their testing process build quality in - and I support engineers who want to find their way in AI-driven QA with intent. If no format fits, I publish materials on my",
  "offers.introBlog": "blog",
  "offers.introAnd": "and in my",
  "offers.introNewsletter": "newsletter",
  "offers.teamHeading": "For teams and companies",
  "offers.teamLead":
    "Work with your organization: a quality process audit and training for your team. B2B invoicing, work in your environment.",
  "offers.individualHeading": "For individuals",
  "offers.individualLead":
    "1:1 work on your career, your test architecture and your daily use of AI.",
  "offers.cardAria": "See the offer:",
  "offers.cardAriaFallback": "See the offer details",
  "offers.waitlist": "Waitlist",
  "offers.back": "Back to services",
  "offers.all": "See all services",
  "offers.soldOutAria": "Offer status: no free places - join the waitlist",
  "offers.soldOut": "No free places",
  "offers.waitlistHeading": "Join the waitlist",
  "offers.waitlistText":
    "I work with a small number of people at a time, and all places are taken now. Leave your contact and I will tell you first when a place is free.",
  "offers.waitlistCta": "Join the waitlist",
  "offers.interested": "Interested?",
  "offers.interestedText":
    "Book a free 15-minute call. We will talk about your needs.",
  "offers.waitlistSubject": "Waitlist",
  "offers.waitlistBody":
    "Hi Michalina,\n\nI would like to join the waitlist for: {title}.\n\nA few words about me / what I am looking for:\n\n",

  "contact.title": "Contact",
  "contact.email": "Send an email",
  "contact.booking": "Book a meeting",
  "contact.socialAria": "Visit my profile on",

  "newsletter.title": "Stay up to date with LLM and QA! 🚀",
  "newsletter.text":
    "Practical notes on testing, QA processes and modern quality strategy. No fluff - for testers and leaders who want to get quality right. The newsletter is in Polish.",
  "newsletter.emailLabel": "Email address",
  "newsletter.placeholder": "Your email...",
  "newsletter.submit": "Sign me up!",
  "newsletter.consent":
    "When you join, you agree to receive news from me. You can unsubscribe at any time.",

  "consent.aria": "Analytics consent",
  "consent.text": "We use analytics to improve this site.",
  "consent.reject": "Reject",
  "consent.accept": "Accept",

  "footer.copyright": "All rights reserved. Made by",
  "footer.theme": "Theme created by",
  "footer.assets": "& assets designed by",
  "footer.cookieSettings": "Analytics settings",

  "blog.metaTitle": "Blog | Michalina Graczyk",
  "blog.metaDescription":
    "Articles about LLM evaluation, AI testing, mobile QA and quality engineering. Practical advice and thoughts from a QA leader.",
  "blog.rssTitle": "Michalina Graczyk - Blog (English)",
  "blog.empty": "New articles are coming soon. Check back soon!",
  "blog.readMore": "Read more",
  "blog.latestTitle": "From the blog",
  "blog.latestSubtitle": "Latest posts about quality, testing and LLMs",
  "blog.viewAll": "All posts",
  "blog.back": "Back to the blog",
  "blog.allArticles": "See all articles",
  "blog.readingTime": "min read",
  "blog.postPl": "Post in Polish",
  "blog.postEn": "Post in English",
  "blog.devtoTitle": "This article is also published on DEV.to",
  "blog.devtoText": "Join the discussion, leave a comment or a reaction!",
  "blog.devtoCta": "Read and discuss on DEV.to",
  "blog.translatedNote": "This post is translated from Polish.",
  "blog.translatedLink": "Read the original",

  "cv.metaTitle": "CV | Michalina Graczyk - Engineering Manager",
  "cv.metaDescription":
    "CV and work experience. Engineering Manager with more than 10 years of experience in IT, specializing in QA, test automation and AI-driven testing.",
  "cv.about": "About me",
  "cv.experience": "Experience",
  "cv.education": "Education",
  "cv.certifications": "Certifications",
  "cv.talks": "Talks",
  "cv.publications": "Publications",
  "cv.host": "Host:",
} satisfies Record<keyof typeof pl, string>;

export const ui = { pl, en } as const;

export type UIKey = keyof typeof pl;
