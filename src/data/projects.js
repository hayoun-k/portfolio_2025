import March1Women from "../assets/image/works/march1womenusa.webp";
import MapleMoss from "../assets/image/works/maple-moss.webp";
import LandingPage from "../assets/image/works/landing-page_2.png";
import Chart from "../assets/image/works/js-simulation-chart.png";
import ScoutPic from "../assets/image/works/photo-search-app.jpg";
import Oreobot from "../assets/image/works/oreobot.png";
import ProperHoldings from "../assets/image/works/properholdings.jpg";

/**
 * Categories pick the panel’s cloth:
 * client → skyway, demo → morning mist, community/personal → lilac.
 * The label always travels with the color, so color is never the only signal.
 *
 * Optional `site` and `code` URLs appear as "Visit site" / "Code" in the sheet's hem.
 * Leave them empty when a project has no public link: the hem then shows only the ask.
 */
export const categories = {
  client: { label: "Client", cloth: "var(--skyway)" },
  demo: { label: "Demo", cloth: "var(--morning-mist)" },
  community: { label: "Community", cloth: "var(--lilac)" },
  personal: { label: "Personal", cloth: "var(--lilac)" },
};

export const projects = [
  {
    id: "march1",
    site: "https://march1womenusa.org/",
    code: "",
    area: "a",
    image: March1Women,
    title: "3.1 Women’s Association",
    subject: "Bilingual website · design, build and Sanity CMS",
    category: "client",
    techStack: ["Astro", "Tailwind CSS", "Sanity", "Cloudflare Pages"],
    // Authored markup: the Korean name carries lang="ko" so it is voiced and set as Korean.
    descriptionHtml:
      "The 3.1 Women’s Association in the United States (<span lang=\"ko\">미주3.1여성동지회</span>) is a nonprofit that honors the women of the Korean independence movement. I designed and built its bilingual Korean and English website from start to finish. I created the visual design, from the warm, archival look to the hero built around a historic handwritten Korean flag, and developed it as a fast, responsive Astro site styled with Tailwind CSS. I set up Sanity as the content management system, so the team can post announcements, press coverage, videos, and history programs themselves without touching code. I also handled hosting and deployment on Cloudflare Pages. The result is a site that is easy for visitors to navigate and easy for the organization to keep up to date.",
  },
  {
    id: "maple-moss",
    site: "https://maple-moss-test.pages.dev/",
    code: "",
    area: "b",
    image: MapleMoss,
    title: "Maple & Moss",
    subject: "Café website with an AI chatbot",
    category: "demo",
    techStack: [
      "Cloudflare Pages & Pages Functions",
      "Workers AI",
      "AI Gateway",
      "D1",
      "Vanilla HTML/CSS/JS",
    ],
    description:
      "Maple & Moss is a demo website for a fictional neighborhood café. It shows how a small local business could pair a polished, easy-to-browse website with an AI chatbot. The site covers the café’s menu, hours, location, and atmosphere in a warm, cozy design that works on desktop and mobile. The embedded chatbot answers customer questions in plain language, such as “What’s vegan?”, “Are you open on Sunday?”, or “What goes well with a latte?” It answers from the café’s own menu and details, so visitors get quick, accurate answers without calling or searching through pages. I built it as a proof of concept to explore how conversational AI can improve the customer experience for small businesses. I worked on every layer, from the visual design to how the chatbot behaves.",
  },
  {
    id: "landing",
    area: "c",
    image: LandingPage,
    // TODO: confirm the client or product name; drafted from the screenshot’s telehealth copy.
    title: "Telehealth Landing Page",
    subject: "Responsive landing page for a telehealth client",
    category: "client",
    techStack: [],
    description:
      "A landing page I built for a client’s telehealth platform. It introduces the platform, shows how it helps people stay healthy at work and at home, and leads visitors to get started. I turned the design into clean, responsive code that holds its layout from phones to wide desktop screens, and kept the page light so it loads quickly.",
  },
  {
    id: "proper-holdings",
    area: "h",
    image: ProperHoldings,
    title: "Proper Holdings",
    subject: "Vacation rental site with a direct-booking engine",
    category: "client",
    techStack: [
      "Astro",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Stripe",
      "Hospitable API",
      "iCal sync",
    ],
    description:
      "Proper Holdings is a short-term and vacation rental property management company. I’m building its website and its own direct-booking platform, so guests can book stays straight from the company instead of only through Airbnb or VRBO. The marketing side covers the home page, corporate stays, neighborhoods, property listings, and testimonials, and I’m moving it from an older static HTML site to Astro. Behind it is a full booking engine: guests check live availability, pick their dates, and pay securely with Stripe. Bookings sync with Hospitable, the company’s property management system, and a scheduled job pulls in the Airbnb and VRBO calendars every six hours so dates are never double-booked. An admin page lets the team manage bookings in one place. Instead of a static site, it runs on Cloudflare’s edge network as a Cloudflare Worker, with bookings and properties stored in a Cloudflare D1 database.",
  },
  {
    id: "starforce",
    site: "",
    code: "",
    area: "d",
    image: Chart,
    title: "Maplestory Simulator",
    subject: "Starforce simulator for the Oreo Guild",
    category: "community",
    techStack: ["JavaScript", "Plotly.js"],
    description:
      "This is a custom-built web simulator designed for the Oreo Guild players on MapleStory’s GMS Heroic servers (Kronos, Hyperion). It allows users to simulate Starforce enhancements by inputting equipment level, starting star, goal star, and various event settings like Starcatch, Shining StarForce events, Safeguard options, and MVP discounts. The simulator calculates meso consumption, enhancement attempts, item destruction chances, and provides detailed simulation logs, results, and statistical insights. It also features a cost table and success rate table for Starforcing based on user settings, complete with visualized simulation data using Plotly.js.",
  },
  {
    id: "scoutpic",
    site: "https://nextjs-image-search-app.vercel.app/",
    code: "",
    area: "e",
    image: ScoutPic,
    title: "ScoutPicFinder",
    subject: "Image search with the Unsplash API",
    category: "personal",
    techStack: ["Next.js", "Unsplash API", "Axios"],
    description:
      "This is a clean, responsive image search app built with Next.js. It allows users to search for photos using the Unsplash API and view results instantly. Users can open original images or download them in small, medium, or large sizes. The project features custom components like SearchBar, ImageList, and ImageShow, clean API handling with Axios, simple navigation with a logo and About page link, and custom fonts for a polished look. It’s fully responsive and credits Unsplash photographers in the footer.",
  },
  {
    id: "oreobot",
    site: "",
    code: "",
    area: "f",
    image: Oreobot,
    title: "Oreobot",
    subject: "Discord bot on Cloudflare Workers",
    category: "personal",
    techStack: ["JavaScript", "Cloudflare Workers"],
    // Authored markup (inline <code>), rendered with set:html.
    descriptionHtml:
      "A lightweight Discord bot built with JavaScript and Cloudflare Workers. It responds to slash commands like <code>/oreo</code> to send a random post from r/Oreos, and <code>/ursus</code> to display time windows adjusted to the user’s local time. The bot runs serverlessly, securely handles Discord interactions, and includes a custom script for registering commands globally.",
  },
];
