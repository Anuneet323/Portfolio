// Define your core values in variables for quick Setup
const YOUR_NAME = "<Your Name>";
const YOUR_INTRODUCTION = "<Your Introduction>";
const YOUR_POSITION = "<Your Job position>";
const YOUR_UNIVERSITY = "<Your University>";
const YOUR_COMPANY_NAME = "<Your Company Name>";
const YOUR_SKILLS = [
  "<Your Skills>",
  "<Your Skills>",
  "<Your Skills>",
];
const YOUR_SOFT_SKILLS = [
  "<Your Soft Skills>",
  "<Your Soft Skills>",
  "<Your Soft Skills>",
];
const MORE_KEYWORDS = [
  "<Your Keywords>",
  "<Your Keywords>",
  "<Your Keywords>",
];
const YOUR_SOCIAL_LINKS = [
  "https://www.linkedin.com/in/Your-Namei",
  "https://github.com/your-username",
  "https://gitlab.com/your-username",
  "https://discord.com/users/your-id",
  "https://buymeacoffee.com/your-username",
  "https://www.patreon.com/your-username",
  "https://stackoverflow.com/users/your-id",
  "https://www.youtube.com/@your-username",
  "https://x.com/your-username",
  "https://instagram.com/your-username",
  "<Your other links>",
];
const YOUR_GENDER = "<Your Gender>"; // Optional: Delete or leave blank if you prefer not to specify
const YOUR_SITE_URL = "https://yourdomain.com"; // Update this with your actual site URL



export const siteConfig = {
  name: "Anuneet Singh Chauhan - Portfolio",

  description:
    "B.Tech student and full-stack developer specializing in MERN stack, backend APIs, and cloud basics.",

  logo: {
    url: "/favicon-dark.svg",
    href: "/favicon-dark.svg",
  },

  meta: {
    keywords:
      "Anuneet Singh Chauhan, Full Stack Developer, MERN Stack, React, Node.js, MongoDB, Portfolio, B.Tech Student",

    author: "Anuneet Singh Chauhan",

    viewport: "width=device-width, initial-scale=1",

    "og:title": "Anuneet Singh Chauhan - Portfolio",
    "og:description":
      "Full-stack developer with experience in MERN stack, APIs, and cloud fundamentals.",
    "og:type": "website",
    "og:url": "https://your-vercel-url.vercel.app",
    "og:image": "/favicon-dark.svg",

    "twitter:card": "summary_large_image",
    "twitter:title": "Anuneet Singh Chauhan - Portfolio",
    "twitter:description":
      "Full-stack developer with experience in MERN stack, APIs, and cloud fundamentals.",
    "twitter:image": "/favicon-dark.svg",
  },
  structuredData: {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": YOUR_NAME,
    "url": YOUR_SITE_URL,
    "sameAs": YOUR_SOCIAL_LINKS,
    "jobTitle": YOUR_POSITION,
    "worksFor": {
      "@type": "Organization",
      "name": YOUR_COMPANY_NAME
    },
    "alumniOf": YOUR_UNIVERSITY,
    // Optional: Delete or leave blank if you prefer not to specify your gender
    "gender": YOUR_GENDER,
    "image": "/favicon-dark.svg",
    "description": `${YOUR_INTRODUCTION}, Specializing in ${YOUR_SKILLS.join(", ")} and ${YOUR_SOFT_SKILLS.join(", ")}`
  },
  favicon: {
    light: "/favicon-light.svg",
    dark: "/favicon-dark.svg",
  },
};

// JavaScript logic to handle dynamic favicon switching
if (typeof window !== 'undefined') {
  const setFavicon = () => {
    const faviconElement = document.querySelector('link[rel="icon"]') as HTMLLinkElement | null;
    if (faviconElement) {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        faviconElement.href = siteConfig.favicon.dark;
      } else {
        faviconElement.href = siteConfig.favicon.light;
      }
    }
  };
setFavicon();
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', setFavicon);
}
