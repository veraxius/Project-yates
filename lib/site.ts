export const nav = [
  // "The Experience" (/#experience) was removed from the menu: it sat next to
  // "YBU EXPERIENCE" and read like the same tab twice. The home page's hero buttons
  // still scroll to that section.
  { label: "YBU LEARN", href: "/learn", note: "Broker Certification Experience" },
  { label: "YBU EXPERIENCE", href: "/yb-experience", note: "Events & Experiences" },
  { label: "YBU NETWORK", href: "/network", note: "Community & Relationships" },
  { label: "YBU OPPORTUNITIES", href: "/opportunities", note: "Talent & Business Pipeline" },
  { label: "About YBU", href: "/about", note: "Our approach and industry" },
];

// The course lives on LearnWorlds, which owns the accounts, passwords and
// sessions. Members who are already signed in there go straight to their
// course; everyone else sees LearnWorlds' own sign-in. This is a public
// address, not a secret. (The /login page remains as a fallback.)
export const SCHOOL_URL = "https://ybuniversity.learnworlds.com";
// The course page on LearnWorlds: members go in, everyone else sees the course
// with its buy button. Every "Enroll" and "Log In" button on this site goes here.
export const COURSE_URL = `${SCHOOL_URL}/course/the-modern-yacht-broker`;
// Student Login goes straight to LearnWorlds' course catalog: members who are
// already signed in land on their course, everyone else sees LearnWorlds' sign-in.
export const LOGIN_HREF = `${SCHOOL_URL}/courses`;
// TEMPORARY (until the course content goes live on LearnWorlds): point Enroll
// at the Discovery Pass form instead of LearnWorlds. Revert to COURSE_URL once
// the course is ready.
export const ENROLL_HREF = "/discovery-pass";

// Public contact details, shown on the Contact and About pages and in the footer.
export const CONTACT_EMAIL = "info@ybuniversity.com";
export const CONTACT_PHONE = "(561) 471-5200";
export const CONTACT_PHONE_HREF = "+15614715200";

// Social accounts shown as icons in the footer. An icon appears only once its
// address is filled in, so the footer never shows a dead link.
// TODO(link): the client still has to send the account addresses.
export const socialLinks: { id: "instagram" | "facebook" | "x" | "linkedin" | "youtube" | "tiktok"; label: string; href: string }[] = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/yachtbrokeruniversity/" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/yachtbrokeruniversity/" },
  { id: "x", label: "X", href: "https://x.com/yachtuniversity" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/company/yacht-broker-university" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@mYBUniversity" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@yachtbrokeruniversity" },
];

// The Palm Beach Yachts ecosystem, shown in the footer for cross-traffic between
// its five properties. Order and the exact URLs come from the client's email
// ("the order of the logos is left to right: YB University, Palm Beach Yachts,
// Florida Yacht Sales, Peanut Island Yacht Club and Gene Yacht Wizard").
// Each logo file is white on transparent, in /public.
export const ecosystem: { name: string; href?: string; logo?: string; logoWidth?: number; logoHeight?: number }[] = [
  { name: "YB University", href: "/", logo: "/yb-university-logo-horizontal-white.png", logoWidth: 160, logoHeight: 38 },
  { name: "Palm Beach Yachts", href: "https://palmbeachyachts.com", logo: "/palm-beach-yachts-logo-vertical-white.png", logoWidth: 160, logoHeight: 76 },
  { name: "Florida Yacht Sales", href: "https://floridayachtsales.com", logo: "/florida-yacht-sales-logo-white.png", logoWidth: 160, logoHeight: 28 },
  { name: "Peanut Island Yacht Club", href: "https://peanutislandboatclub.com", logo: "/peanut-island-yacht-club-logo-white.png", logoWidth: 160, logoHeight: 28 },
  { name: "Gene Yacht Wizard", href: "https://geneyachtwizard.com", logo: "/gene-yacht-wizard-logo-white.png", logoWidth: 160, logoHeight: 28 },
];

export const footerColumns = [
  {
    title: "EXPLORE",
    links: [
      { label: "The Experience", href: "/#experience" },
      { label: "YBU Learn", href: "/learn" },
      { label: "YBU Experience", href: "/yb-experience" },
      { label: "YBU Network", href: "/network" },
      { label: "YBU Opportunities", href: "/opportunities" },
    ],
  },
  {
    // The campaign landing pages (lib/landing-paths.ts). They are written for ads,
    // QR codes and referrals, and this column is the only place on the site that
    // links to them. They are not in the main menu on purpose.
    title: "FIND YOUR PATH",
    links: [
      { label: "Discover a New Career", href: "/discover" },
      { label: "Reinvent Your Career", href: "/reinvent" },
      { label: "For Entrepreneurs", href: "/entrepreneurs" },
      { label: "Creators Collective", href: "/creators" },
      { label: "Campus Experience", href: "/campus" },
      { label: "Free Discovery Pass", href: "/discovery-pass" },
    ],
  },
  {
    title: "ABOUT",
    links: [
      { label: "About YB University", href: "/about" },
      // TODO(link): point this at the Palm Beach Yachts website once the client confirms the URL.
      { label: "Palm Beach Yachts", href: "/about" },
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "STUDENT ACCESS",
    links: [
      { label: "Log In", href: LOGIN_HREF },
      { label: "My Learning", href: LOGIN_HREF },
      { label: "Student Network", href: LOGIN_HREF },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Educational Credential Disclaimer", href: "/credential-disclaimer" },
    ],
  },
];
