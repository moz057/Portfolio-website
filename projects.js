// Fill in the optional links when they are ready to share publicly.
const portfolioProfile = {
  name: "Ramson",
  resume: null,
  email: "ramsonmaxwell57@gmail.com",
  phone: "09171563368",
  github: "https://github.com/moz057",
  linkedin: null,
};

// Projects appear in this order on the home and projects pages. Paths are relative to the home page.
const projects = [
  {
    slug: "last-shot",
    href: "projects/last-shot.html",
    title: "Last Shot",
    description: "A Western pixel-art party game where unusual answers give you an edge.",
    overview: "Each round starts with a prompt. Players earn more power for answers others don’t choose, then spend it on their next move. Private rooms let two to six friends play together, and bots can fill open seats.",
    technologies: ["JavaScript", "Node.js", "Socket.IO", "Canvas"],
    image: {
      src: "assets/last-shot.jpg",
      alt: "Last Shot main menu with a pixel-art Western town, a Play button, and six selectable cowboys.",
      width: 1280,
      height: 800,
    },
    links: [
      { label: "Live demo", url: "https://last-shot.dcism.org/" },
      { label: "Source code", url: "https://github.com/moz057/LAST-SHOT" },
    ],
    sections: [
      {
        title: "The idea",
        text: "A good party game rewards players for thinking differently. In Last Shot, the scoring depends on both the rarity of an answer and how many other players pick it. The power earned from an answer carries into the next phase of the round.",
      },
      {
        title: "Multiplayer",
        text: "Players join a shared room with a code. The server runs the timers, keeps answers and decisions private until the reveal, and sends the same game state to everyone in the room.",
      },
      {
        title: "Technical decisions",
        text: "Room management, scoring, and round resolution live in separate JavaScript classes. Node.js runs the game rules, Socket.IO delivers live updates, and the browser draws the pixel-art scenes on Canvas.",
      },
      {
        title: "What you can try",
        text: "Start a room with friends or fill open seats with practice bots. The source repository includes local setup instructions and tests for scoring, game rules, and multiplayer behavior.",
      },
    ],
  },
  {
    slug: "noteloop",
    href: "projects/noteloop.html",
    title: "Noteloop",
    description: "A study tool that turns STEM notes into five practice questions with explanations after each quiz.",
    overview: "The app grades your responses and explains the answers so you can see what to revisit. A built-in Newton’s laws quiz lets you try the full flow without an API key.",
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
    slug: "campusconnect",
    href: "projects/campusconnect.html",
    title: "CampusConnect",
    description: "A campus hub where students can find events, join organizations, and register in one place.",
    overview: "I worked on signup, cancellations, and a waitlist that gives the next eligible student a ticket when a spot opens. Organizers can check attendees in by scanning a QR code or looking up their registration.",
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
];
