export type RoleKey = "all" | "ai-seo" | "web-pm" | "product-owner";

export interface RoleView {
  key: RoleKey;
  label: string;
  badge: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  highlights: { value: string; label: string; context: string }[];
  featuredCaseStudies: string[];
}

export const PROFILE = {
  name: "Shafay Munir",
  location: "Vilnius, Lithuania",
  availability: "EU Timezone · Open to Remote & On-Site Roles across the EU",
  phone: "+370 692 28 728",
  phoneHref: "tel:+37069228728",
  email: "shafaymunir890@gmail.com",
  linkedin: "https://www.linkedin.com/in/shafay-munir/",
};

export const ROLE_VIEWS: Record<RoleKey, RoleView> = {
  all: {
    key: "all",
    label: "Full Profile",
    badge: "Web Product Manager · Product Owner · AI Search & GEO Specialist",
    headline: "Built the product. Scaled the search. Shipped to $17M Series A.",
    subheadline:
      "Nearly 3 years driving organic growth, AI search visibility (GEO/AEO), and end-to-end web & SaaS product execution at a Silicon Valley B2B SaaS startup—from stealth launch to 1.02M impressions and 50+ enterprise restaurant clients.",
    ctaText: "Explore Case Studies",
    highlights: [
      { value: "1.02M", label: "Google Impressions", context: "From 0 at soft launch (aioapp.com)" },
      { value: "$17M", label: "Series A Raised", context: "Investor-ready web & product suite" },
      { value: "50+", label: "Live Client Sites", context: "Website Builder & SEO framework" },
      { value: "~70%", label: "Manual Effort Cut", context: "AI review & 8-module content engine" },
    ],
    featuredCaseStudies: ["aio-growth", "aio-web-squad", "aio-product-suite", "extendons-seo"],
  },
  "ai-seo": {
    key: "ai-seo",
    label: "AI Search & SEO",
    badge: "AI Search & SEO Specialist · Generative Engine Optimization (GEO/AEO)",
    headline: "Found on Google. Cited by ChatGPT, Perplexity & AI Overviews.",
    subheadline:
      "In-house AI Search & SEO specialist running a dual growth engine: scaling traditional Google rankings from 0 to 1.02M impressions while engineering brand citations, entity signals, and llms.txt discoverability across LLMs.",
    ctaText: "View AI SEO & GEO Work",
    highlights: [
      { value: "1.02M", label: "Search Impressions", context: "21.7K clicks · Avg. position 8" },
      { value: "Biweekly", label: "GEO / AEO Audits", context: "ChatGPT, Perplexity, AI Overviews & Copilot" },
      { value: "8 Modules", label: "NLP Content Engine", context: "Hours of blog production cut to minutes" },
      { value: "Top 1–3", label: "US Shopify Rankings", context: "10/10 apps in US Top 10 · DR 59" },
    ],
    featuredCaseStudies: ["aio-growth", "geo-framework", "extendons-seo"],
  },
  "web-pm": {
    key: "web-pm",
    label: "Web Product Manager",
    badge: "Web Product Manager · Growth, IA, CRO & Cross-Functional Delivery",
    headline: "From 'too confusing to understand' at soft launch to a $17M Series A.",
    subheadline:
      "Stepped into a fragmented soft launch with zero roadmap, rebuilt the entire information architecture across 6 product suites and 30+ products, and led an 8-department Website Squad shipping on sprint cadence.",
    ctaText: "View Web PM Case Study",
    highlights: [
      { value: "6 Suites", label: "30+ Products Mapped", context: "Additive IA & conversion architecture" },
      { value: "8 Depts", label: "Website Squad Lead", context: "SEO, Copy, Design, Anim, Product, Dev, Sec, QA" },
      { value: "1.02M", label: "Organic Reach", context: "21.7K high-intent B2B clicks" },
      { value: "50+", label: "Clients Acquired", context: "High-converting B2B SaaS funnels" },
    ],
    featuredCaseStudies: ["aio-web-squad", "aio-growth"],
  },
  "product-owner": {
    key: "product-owner",
    label: "Product Owner",
    badge: "Product Owner · Associate Product Manager (B2B SaaS & AI Modules)",
    headline: "Owned the 9-product Marketing module from stealth mode to Series A.",
    subheadline:
      "Joined AIO in stealth mode and owned the end-to-end roadmap, PRDs, user stories, and engineering handoffs across Website Builder, Smart CRM, Campaigns, AI Reputation Management, Loyalty, Gift Cards, Deals, Smart Menu Boards, and CAMP.",
    ctaText: "View Shipped Products",
    highlights: [
      { value: "9 Products", label: "End-to-End Ownership", context: "Full AIO Marketing module suite" },
      { value: "50+", label: "Restaurant Websites", context: "WCAG 2.1 AA compliant Website Builder" },
      { value: "~70%", label: "Review Time Saved", context: "AI Google & Yelp response engine" },
      { value: "3 Channels", label: "Unified Ad & CRM Hub", context: "Meta, Google & Yelp in CAMP" },
    ],
    featuredCaseStudies: ["aio-product-suite", "aio-web-squad"],
  },
};

export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  company: string;
  period: string;
  summary: string;
  problem: string;
  execution: string[];
  outcomes: { metric: string; detail: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "aio-growth",
    tag: "AI Search, Technical SEO & Content Automation",
    title: "Scaling AIO from Zero Search Presence to 1.02M Impressions",
    company: "AIO (Silicon Valley B2B SaaS · $17M Series A)",
    period: "Aug 2024 – Jun 2026",
    summary:
      "Built the organic acquisition and LLM visibility engine from scratch across aioapp.com (6 product suites, 30+ products) and rolled out the technical SEO framework across 50+ restaurant client websites.",
    problem:
      "AIO launched with zero search visibility, confusing site structure, and zero tracking of how ChatGPT, Perplexity, and Google AI Overviews represented the brand.",
    execution: [
      "Rebuilt site taxonomy, search intent mapping, metadata, and internal linking across 30+ product pages and 50+ live client sites.",
      "Implemented entity SEO, structured schema markup, Core Web Vitals fixes, and llms.txt / robots.txt rules for AI crawler readability.",
      "Designed an 8-module NLP content automation pipeline with human QA, shipping FAQ-rich, citation-ready articles in minutes instead of hours.",
    ],
    outcomes: [
      { metric: "1.02M Impressions", detail: "21.7K organic clicks & avg. position 8 within 12 months" },
      { metric: "50+ Client Sites", detail: "Standardized technical SEO & schema live in production" },
      { metric: "Hours → Minutes", detail: "8-module AI content workflow with built-in editorial checks" },
    ],
  },
  {
    id: "geo-framework",
    tag: "Generative Engine Optimization (GEO / AEO)",
    title: "Biweekly AI Visibility Audits & Prompt-to-Purchase Funnel",
    company: "AIO · Proprietary GEO Methodology",
    period: "2024 – 2026",
    summary:
      "Operationalized a repeatable 5-step biweekly AI search audit across ChatGPT, Perplexity, Google AI Overviews, and Bing Copilot to capture high-intent buyer prompts and follow-up questions.",
    problem:
      "B2B buyers shifted from clicking 10 blue links to asking AI tools multi-turn comparison and edge-case follow-up questions where brands with unclear facts get dropped.",
    execution: [
      "Built buyer prompt libraries covering Awareness ('Best tool for...'), Consideration ('Brand vs Competitor'), and Action ('Does it work without POS?').",
      "Tracked brand mention rate, citation links, share of voice, AI bot visits, and GA4 AI referrals biweekly using Profound, Otterly, and Peec AI.",
      "Closed content and schema gaps with standalone factual answers, comparison tables, and verified pricing/demo pages.",
    ],
    outcomes: [
      { metric: "4 AI Engines", detail: "Continuous tracking across ChatGPT, Perplexity, AI Overviews & Copilot" },
      { metric: "Full-Funnel Citations", detail: "Captured both initial shortlists and follow-up edge-case prompts" },
      { metric: "Repeatable Playbook", detail: "Templated prompt sets, schema checklists, and biweekly reporting" },
    ],
  },
  {
    id: "aio-web-squad",
    tag: "Web Product Management & Cross-Functional Leadership",
    title: "Turning a Failed Soft Launch into an Investor-Ready Platform",
    company: "AIO · Website Squad Lead",
    period: "Aug 2024 – Jun 2026",
    summary:
      "Replaced ad-hoc stakeholder requests and departmental silos with a unified web product roadmap, sprint cadence, and an 8-department Website Squad.",
    problem:
      "After soft launch, external feedback was blunt: the website was too confusing to understand, had no single owner, and requests were prioritized by whoever spoke loudest.",
    execution: [
      "Assembled and led named leads across SEO, Copy, Design, Animation, Product, Dev, Security, and QA with a 5-stage release pipeline (Internal → Main/QA → UAT → Security → Prod).",
      "Engineered an additive information architecture and page template system so new products launched without triggering full-site redesigns.",
      "Embedded CRO, hero/CTA A/B tests, heatmap analysis (Microsoft Clarity), and GA4/GTM funnel tracking into every release.",
    ],
    outcomes: [
      { metric: "$17M Series A", detail: "Website positioned and investor-ready by Series A close" },
      { metric: "8 Departments", detail: "Aligned under one impact-prioritized sprint backlog" },
      { metric: "50+ Clients", detail: "Clearer product positioning driving B2B demo signups" },
    ],
  },
  {
    id: "aio-product-suite",
    tag: "SaaS Product Ownership (0 → 1 Execution)",
    title: "Owning AIO's 9-Product Marketing Module from Stealth Mode",
    company: "AIO · Associate Product Manager (Product Owner)",
    period: "Aug 2024 – Jun 2026",
    summary:
      "Defined PRDs, user stories, UX flows, and KPIs for all 9 products inside the AIO Marketing suite—serving as the core onboarding and retention engine for restaurant operators.",
    problem:
      "Restaurant owners needed an all-in-one marketing and digital storefront system integrated with POS without juggling disconnected agencies and tools.",
    execution: [
      "Website Builder: Shipped template system, global brand sync, live SEO/Pixel settings, online ordering/reservations, and built-in WCAG 2.1 AA accessibility checks across 50+ sites.",
      "Smart CRM & Campaigns: Built auto-populated guest profiles (Regulars, Lapsed, VIPs) with automated Email, SMS, and Push re-engagement journeys.",
      "Reputation, Loyalty & CAMP: Shipped AI review responses for Google & Yelp (~70% manual time reduction), tier-based loyalty, POS gift cards, real-time 86'd menu sync, and unified Meta/Google/Yelp ads.",
    ],
    outcomes: [
      { metric: "9 Shipped Products", detail: "Website Builder, CRM, Campaigns, Reviews, Loyalty, Gift Cards, Deals, Menu Boards & CAMP" },
      { metric: "~70% Time Saved", detail: "Automated AI sentiment detection and review replies" },
      { metric: "WCAG 2.1 AA", detail: "Automated ADA compliance auditing built into every site" },
    ],
  },
  {
    id: "extendons-seo",
    tag: "Marketplace SEO & Authority Building",
    title: "Ranking 10 Shopify Apps into the US Top 10 (Positions #1–3)",
    company: "United Sol (Extendons)",
    period: "Sep 2023 – Mar 2024",
    summary:
      "Owned organic growth and marketplace discoverability for 10 Shopify applications competing in the US eCommerce market.",
    problem:
      "High competition in the US Shopify ecosystem required stronger domain authority, technical app documentation, and intent-focused content to break onto page one.",
    execution: [
      "Executed skyscraper content, eCommerce guest posts, and targeted community distribution across Medium, Quora, and Shopify forums.",
      "Optimized Shopify app store listings, technical docs, and on-page keyword targeting for US merchant search intent.",
    ],
    outcomes: [
      { metric: "10 / 10 Apps", detail: "Ranked in US Top 10, with Scroll Freely hitting #1 on 6/11 keywords" },
      { metric: "261K Impressions", detail: "2.35K organic clicks generated in 3 months (GSC)" },
      { metric: "Domain Rating 59", detail: "Grew Extendons to 2.0K backlinks across 254 linking domains" },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Web Product Manager · Product Owner · AI SEO Specialist",
    company: "AIO (Silicon Valley, San Jose, CA — Remote)",
    period: "Aug 2024 – Jun 2026",
    bullets: [
      "Took aioapp.com from zero search visibility to 1.02M Google impressions and 21.7K clicks across 6 product suites and 30+ products.",
      "Owned the 9-product AIO Marketing module end-to-end from stealth mode through 50+ restaurant clients and a $17M Series A.",
      "Led an 8-department Website Squad (SEO, Copy, Design, Animation, Product, Dev, Security, QA) on a business-impact sprint cadence.",
      "Built biweekly GEO/AEO visibility audits across ChatGPT, Perplexity, Google AI Overviews, and Bing Copilot, plus an 8-module NLP content automation engine.",
    ],
  },
  {
    role: "SEO Team Lead",
    company: "Cretesol Technologies (Islamabad / Dubai)",
    period: "Mar 2024 – Aug 2024",
    bullets: [
      "Led SEO strategy, technical audits, keyword opportunity analysis, and off-page link building across concurrent client websites.",
      "Managed and mentored a team of SEO specialists, owning sprint prioritization, QA standards, and cross-functional alignment with dev and design.",
    ],
  },
  {
    role: "SEO Executive",
    company: "United Sol (Extendons)",
    period: "Sep 2023 – Mar 2024",
    bullets: [
      "Owned SEO for 10 Shopify apps in a 22-app suite and ranked all 10 into the US Top 10 (frequently #1–3), generating 261K impressions in 3 months.",
      "Scaled Extendons to Ahrefs Domain Rating 59 with 2.0K backlinks from 254 referring domains via outreach, guest posts, and Shopify community engagement.",
    ],
  },
];

export const TOOLKIT_GROUPS = [
  {
    title: "AI Search (GEO / AEO) & LLMs",
    items: ["Profound", "Otterly", "Peec AI", "ChatGPT", "Claude", "Gemini", "Perplexity", "llms.txt & Entity SEO"],
  },
  {
    title: "Product, CRO & Analytics",
    items: ["GA4", "Google Search Console", "GTM", "Microsoft Clarity", "Looker Studio", "A/B Testing & Funnels", "WCAG 2.1 AA"],
  },
  {
    title: "Technical SEO & Automation",
    items: ["Screaming Frog", "Ahrefs", "Semrush", "SimilarWeb", "Python for SEO", "n8n", "Zapier / Make", "Schema & Core Web Vitals"],
  },
  {
    title: "Platforms & GTM",
    items: ["WordPress", "Shopify", "Webflow / Framer", "HubSpot CRM", "Salesforce CRM", "Meta Ads & Pixel", "Jira / Sprint Roadmaps"],
  },
];

export const EDUCATION = [
  {
    degree: "MSc, International Marketing & Management",
    institution: "ISM University of Management and Economics",
    location: "Vilnius, Lithuania",
  },
  {
    degree: "BS, Information Technology",
    institution: "Bahria University",
    location: "Islamabad, Pakistan",
  },
];