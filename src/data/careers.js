export const CAREERS_EMAIL = "sales@alttrednexxus.com";

// Vercel rejects request bodies over 4.5 MB, so the CV has to stay under that.
export const MAX_CV_MB = 4;

// Teams shown as filters on /careers, and as options in the form while no roles are open.
export const TEAMS = ["Design", "Marketing", "Tech"];

// Add or remove roles here and /careers updates itself, counts and filters included.
// `details` is optional: a role with details expands, a role without goes straight to the form.
// Add `jdUrl` to a role's details to show its "View full JD" button.
export const OPEN_ROLES = [];

// Roles from the Figma design, not shown. To publish one, move it into OPEN_ROLES above.
const ROLE_TEMPLATES = [
  {
    title: "Senior Brand Designer",
    team: "Design",
    meta: ["Bengaluru", "Full-time", "3–5 yrs"],
    details: {
      about:
        "You’ll shape how our clients look and feel — from identity systems to campaign key visuals and Shopify storefronts. You’ll work directly with founders and mentor two mid-level designers.",
      does: [
        "Lead brand identity and campaign projects end to end",
        "Turn strategy into bold, scroll-stopping visual systems",
        "Present work to clients and defend the craft",
      ],
      fits: [
        "You have 3–5 years in a studio or agency",
        "Your portfolio shows range — brand, digital and social",
        "You’re fluent in Figma and Adobe CC",
      ],
    },
  },
  {
    title: "Performance Marketing Manager",
    team: "Marketing",
    meta: ["Bengaluru", "Full-time", "3–6 yrs"],
  },
  {
    title: "Social Media Manager",
    team: "Marketing",
    meta: ["Bengaluru", "Full-time", "2–4 yrs"],
  },
  {
    title: "Shopify Developer",
    team: "Tech",
    meta: ["Hybrid", "Full-time", "2–4 yrs"],
  },
  {
    title: "Motion Designer",
    team: "Design",
    meta: ["Bengaluru", "Full-time", "2–4 yrs"],
  },
  {
    title: "Design Intern",
    team: "Design",
    meta: ["Bengaluru", "Paid · 6 months", "Fresher"],
  },
];
