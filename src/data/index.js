export const NAV_LINKS = ["Services", "Projects", "About", "Careers"];

export const PARTNERS = [
  { name: "52 SHUTIQ",          logo: "/clients/52-shutiq-logo.png" },
  { name: "AMINU",              logo: "/clients/aminu-logo.png" },
  { name: "ARVIEND SUD",        logo: "/clients/arviend-sud-logo.png" },
  { name: "BATRAA",             logo: "/clients/batraa-logo.png" },
  { name: "KIO",                logo: "/clients/kio-logo.png" },
  { name: "LAMCON",             logo: "/clients/lamcon-logo.png" },
  { name: "MANIPAL UNIVERSITY", logo: "/clients/manipal-university-logo.png" },
  { name: "NOBLE MISFIT",       logo: "/clients/noble-mistift-logo.png" },
  { name: "ORACLE",             logo: "/clients/oracle-logo.png" },
  { name: "SALT",               logo: "/clients/salt-logo.png" },
  { name: "SUCESS GYAN",        logo: "/clients/sucess-gyan-logo.png" },
  { name: "SWIGGY",             logo: "/clients/swiggy-logo.png" },
  { name: "UV",                 logo: "/clients/uv-logo.png" },
];

export const SERVICES = [
  {
    num: "01",
    title: "Web Design",
    desc: "Websites That Do The Selling. We Design And Build Conversion-Focused Experiences That Reflect Your Brand At Its Best.",
    tags: ["UI DESIGN"],
  },
  {
    num: "02",
    title: "Development",
    desc: "Every Brand With A Story Deserves A Platform To Tell It. With Fans Who Listen To Your Story. Realized By Experts With One Shared Passion: Creating Digital Things.",
    tags: ["DEVELOPMENT"],
  },
  {
    num: "03",
    title: "Video Production",
    desc: "Brand Films, Product Launches, Campaign Content. We Shoot, Edit, And Deliver Stories That Move People — And Algorithms.",
    tags: ["VIDEO PRODUCTION"],
  },
  {
    num: "04",
    title: "Performance Creatives",
    desc: "From scroll-stopping ads to high-converting campaign assets, we create performance-led visuals backed by insights, iteration, and continuous optimization.",
    tags: ["PERFORMANCE"],
  },
];

export const PROJECTS = [
  {
    id: "01",
    title: "AMINU",
    desc: "Every Brand With A Story Deserves A Platform To Tell It.",
    tags: ["01 RETAIL & BRAND"],
    image: "/projects/aminu.png",
    gradient: "from-emerald-950 via-rose-950 to-neutral-950",
    slug: "aminu",
  },
  {
    id: "02",
    title: "ULTRAVIOLETTE",
    desc: "Cinematic portal experience with fluid physics overlays.",
    tags: ["02 RETAIL & BRAND"],
    image: "/case-work.png",
    gradient: "from-[#0a2f1d] via-[#103a20] to-[#0a1e12]",
    hideOverlay: true,
  },
];

// Two explicit columns — the left column is wider than the right.
// `ratio` is the rendered aspect ratio of each tile (media is object-cover cropped to it).
export const WORK_GALLERY = {
  left: [
    {
      type: "video", src: "/videos/web/salt.mp4", ratio: "16 / 10",
      tag: "Oral Care", href: "https://saltoralcare.com/",
      title: "Salt Oral Care", subtitle: "Performance Creatives",
    },
    {
      type: "image", src: "/videos/web/tann-trim.webp", ratio: "7 / 6",
      tag: "Fashion", href: "https://www.tanntrim.com/",
      title: "Tanntrim", subtitle: "Website Design & Development",
    },
    {
      type: "video", src: "/videos/web/carbonado.mp4", ratio: "2 / 1",
      tag: "Travel", href: "https://www.thecarbonado.com",
      title: "Carbonado", subtitle: "Website Design & Development",
    },
  ],
  right: [
    {
      type: "image", src: "/videos/web/ultraviolette.webp", ratio: "5 / 7",
      tag: "Automotive", href: "https://airspace.ultraviolette.com/",
      title: "UV Airspace", subtitle: "Website Development & Performance Creatives",
    },
    {
      type: "image", src: "/videos/web/aminu.webp", ratio: "5 / 7",
      tag: "Skincare", href: "https://www.aminu.life/",
      title: "Aminu", subtitle: "Performance Creatives & Website Design",
    },
  ],
  // Full-width closing row — keeps the two columns balanced instead of
  // leaving a gap under the shorter one
  feature: {
    type: "image", src: "/videos/web/plenaire.webp", ratio: "2 / 1", focus: "50% 58%",
    tag: "Skincare", href: "https://plenaire.in/",
    title: "Plenaire", subtitle: "Website Design & Development",
  },
};

export const SHOWREEL = [
  { label: "METRO CASH & CARRY — DIWALI CAMPAIGN FILM", video: "/videos/web/showreel-1.mp4", num: "01" },
  { label: "PASCAL SERO — ORACLE",                      video: "/videos/web/showreel-2.mp4", num: "02" },
  { label: "MANIPAL UNIVERSITY",                        video: "/videos/web/showreel-3.mp4", num: "03" },
];

// Case studies shown under the client strip
export const CASE_STUDIES = [
  {
    client: "Aminu",
    title: "Increased the performance for the website homepage and PDP",
    image: "/videos/web/aminu.webp",
    alt: "Aminu skincare campaign — model applying Aminu cream",
    // portrait photo in a landscape card — keep the face and product in frame
    focus: "50% 30%",
    href: "/case-study/aminu",
  },
];

// "What we do" — accordion rows
export const WHAT_WE_DO = {
  intro: {
    lead: "From First Click To Final Checkout, We Build",
    highlight: "The Creative, Campaigns And Experiences",
    tail: "That Make Brands Perform.",
  },
  items: [
    {
      title: "Performance Marketing",
      desc: "Paid campaigns planned, launched and optimised against the numbers that matter — ROAS, CAC and revenue, not vanity metrics.",
      points: ["Meta & Google Ads", "Funnel Strategy", "Creative Testing", "Analytics & Reporting"],
    },
    {
      title: "Brand Creatives",
      desc: "Brand films, product launches and campaign content. We shoot, edit and deliver stories that move people — and algorithms.",
      points: ["Brand Films", "Product Shoots", "Campaign Content", "Ad Creatives"],
    },
    {
      title: "Social Media Management",
      desc: "Always-on content, calendars and community, so your brand shows up consistently and keeps the conversation going.",
      points: ["Content Calendars", "Reels & Short-Form", "Community Management", "Influencer Collaborations"],
    },
    {
      title: "Experience Design",
      desc: "Websites that do the selling. We design and build conversion-focused experiences that reflect your brand at its best.",
      points: ["UX / UI Design", "Website Development", "E-commerce & Shopify", "Landing Pages"],
    },
  ],
};
