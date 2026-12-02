// Fill in the optional links when they are ready to share publicly.
const portfolioProfile = {
  name: "Ramson",
  resume: null,
  email: "ramsonmaxwell57@gmail.com",
  phone: "09171563368",
  github: "https://github.com/moz057",
  linkedin: null,
};

// Featured projects appear in this order. Image paths are relative to index.html.
const projects = [
  {
    slug: "campusconnect",
    href: "projects/campusconnect.html",
    title: "CampusConnect",
    description: "A campus hub where students can find events, join organizations, and register in one place.",
    role: "Registration and attendance",
    technologies: ["React", "TypeScript", "Supabase"],
    image: {
      src: "assets/campusconnect.jpg",
      alt: "CampusConnect event discovery with search, event categories, and the campus calendar.",
      width: 960,
      height: 600,
      surface: "campus",
    },
    links: [
      { label: "Live demo", url: "https://campus-connect-lyart-gamma.vercel.app/" },
      { label: "Source code", url: "https://github.com/moz057/campus-connect" },
    ],
    sections: [
      {
        title: "The problem",
        text: "Students needed one place to discover campus events and organizations. Organizers needed a way to handle limited seats, waitlists, and attendance from the same system.",
      },
      {
        title: "My contribution",
        text: "I worked on registration and attendance, covering event signup, cancellation, waitlist promotion, QR tickets, and check-in.",
      },
      {
        title: "Technical decisions",
        text: "Registration and cancellation run through database functions that lock the event row while allocating seats. When a spot opens before the deadline, the system promotes the earliest eligible waitlist entry and issues a new ticket. Organizer access is scoped to the events they manage.",
      },
      {
        title: "The outcome",
        text: "The live demo brings event discovery, organization membership requests, registration, and attendance into one workflow. Students can manage their registrations from their account, and organizers can check attendees in by ticket or manually.",
      },
    ],
  },
  {
    slug: "noteloop",
    href: "projects/noteloop.html",
    title: "Noteloop",
    description: "A study tool that turns STEM notes into five practice questions with explanations after each quiz.",
    role: null,
    technologies: ["JavaScript", "Node.js", "Gemini"],
    image: {
      src: "assets/noteloop.jpg",
      alt: "Noteloop’s quiz builder with a lecture notes editor and an option to start a sample quiz.",
      width: 960,
      height: 600,
      surface: "notes",
    },
    links: [],
    sections: [
      {
        title: "The problem",
        text: "Lecture notes give students material to review, but creating practice questions takes time. Our group set out to make a short self-check students could take directly from their own STEM notes.",
      },
      {
        title: "The project work",
        text: "Our group built the flow from pasting notes to answering five questions, reviewing a score, and reading the explanations. The interface also includes sample notes and a ready-to-play quiz.",
      },
      {
        title: "Technical decisions",
        text: "A Node.js server keeps the Gemini API key out of the browser and validates the generated quiz before displaying it. The browser handles scoring and can run the built-in Newton’s laws quiz without an API key.",
      },
      {
        title: "The outcome",
        text: "The prototype supports a complete practice session from the built-in sample and can generate new quizzes when configured with a Gemini key. The sample includes a score and an explanation for every answer.",
      },
    ],
  },
  {
    slug: "laundry-pos",
    href: "projects/laundry-pos.html",
    title: "Laundry POS",
    description: "A point-of-sale tool for laundry transactions, Excel reports, and backup recovery.",
    role: "Reporting and backup workflows",
    technologies: ["JavaScript", "IndexedDB", "SQLite"],
    image: {
      src: "assets/laundry-pos.jpg",
      alt: "Laundry POS Reports screen with date filters, an Excel export button, and sales and payment totals.",
      width: 1120,
      height: 700,
      surface: "laundry",
    },
    links: [],
    sections: [
      {
        title: "The problem",
        text: "A laundry counter needs a usable record of orders and payments. Staff also need to export sales totals and recover records if a browser or backup destination becomes unavailable.",
      },
      {
        title: "My contribution",
        text: "I worked on the Excel export and added backup workflows for local folders and an optional backup API, including retry handling and a preview before restore.",
      },
      {
        title: "Technical decisions",
        text: "Transactions live in browser storage. An IndexedDB queue tracks pending backup jobs separately, and the optional SQLite service stores snapshots. Restore saves a recovery copy before replacing the current browser records.",
      },
      {
        title: "The outcome",
        text: "Staff can export sales reports, back up records, and preview a saved snapshot before restoring it on the current register.",
      },
    ],
  },
];
