// FEATURED: your best, live work. Big case-study rows with a screenshot.
// Screenshots live in public/projects/. Swap them for fresh ones any time.
export const featured = [
  {
    name: "PATHE Classroom",
    kind: "Client work · Live",
    image: "/projects/pathe-classroom.jpg",
    url: "classroom.patheinitiative.org",
    summary:
      "A learning platform that puts PATHE's tutors in partner schools and gives every student one place for notes, assignments and progress, plus a board of checked scholarships.",
    built: [
      "Four roles (super admin, admin, tutor, student), each seeing only their own school and class",
      "Notes and file sharing, assignments with marks and feedback, attendance and tutor remarks",
      "Student–tutor chat that admins can review to keep students safe",
      "A scholarships board the PATHE team curates",
    ],
    stack: ["React", "Tailwind", "Supabase"],
    live: "https://classroom.patheinitiative.org",
  },
  {
    name: "VeriTask",
    kind: "Hackathon · PESSA Innovation Challenge",
    image: "/projects/veritask.jpg",
    url: "projectveritask.vercel.app",
    summary:
      "Escrow for campus gigs. The client's money is locked per milestone, AI checks each submission, and payment goes out only when the work is approved.",
    built: [
      "Milestone escrow flow on simulated ₦50,000 wallets",
      "A Claude API plausibility check on submitted work before release",
      "Supabase and Postgres RPC behind the escrow and wallet logic",
      "The redesigned landing page and UI",
    ],
    stack: ["React", "Tailwind", "Supabase", "Postgres RPC", "Claude API"],
    live: "https://projectveritask.vercel.app/",
    repo: "https://github.com/NwakanmaEmmanuel/Veritask",
    team: "With Michael Onuoha and Samuel Oroja (Team Overflow)",
  },
  {
    name: "PATHE Young African Leaders Award",
    kind: "Client work · Live",
    image: "/projects/pathe-gala.jpg",
    url: "pathe-aurum-gala.vercel.app",
    summary:
      "The website for PATHE's awards for young Africans aged 18 to 30, built to take nominations and explain the categories, benefits and awards night.",
    built: [
      "Full site from the client's content: categories, how it works, benefits, key dates and FAQ",
      "A 3-step nomination form",
      "Simplified the design over several rounds of client feedback",
    ],
    stack: ["Frontend", "Vercel"],
    live: "https://pathe-aurum-gala.vercel.app",
  },
];

// MORE BUILDS: compact list under the featured work. `link` is optional.
export const moreProjects = [
  {
    name: "B-Wise",
    note: "AI cash-flow copilot for informal merchants. I owned the frontend and landing page.",
    stack: "React · Node/Express · BMONI API",
    context: "NITHUB Innovation Fair Hackathon",
  },
  {
    name: "Bank-Wallet",
    note: "Bank website clone with deposits, transfers and withdrawals against a raw-SQL Express API.",
    stack: "React · Tailwind · PostgreSQL",
    context: "Nithub",
    link: "https://github.com/NwakanmaEmmanuel/Bank_Wallet_Main",
  },
  {
    name: "iRY",
    note: "Digital greeting card platform. I designed the colour theme, landing page and route map.",
    stack: "React · FastAPI · PostgreSQL",
    context: "Team project",
  },
  {
    name: "OPayPulse",
    note: "Trust scoring, a voice finance assistant and an interop bridge for merchants.",
    stack: "FastAPI · PostgreSQL · SQLAlchemy",
    context: "OPay Innovation Challenge",
  },
  {
    name: "InsureAI",
    note: "AI-assisted insurance product built for a rapid-build challenge.",
    stack: "React · Node.js · QuikDB · Claude API",
    context: "BuildQuik Challenge",
  },
  {
    name: "HNG builds",
    note: "Invoice Management App, Habit Tracker PWA, WhisperBox (encrypted messaging) and a Gemini Chrome extension.",
    stack: "Frontend",
    context: "HNG Frontend Wizards",
  },
];
