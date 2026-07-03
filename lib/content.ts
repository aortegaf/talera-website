/**
 * Central content for the Talera site. Copy lives here so it can be edited
 * without touching layout/markup. All figures are pulled from talera.co.
 */

export const site = {
  name: "Talera",
  url: "https://www.talera.co",
  tagline: "Scale Smarter. Operate Stronger.",
  email: "daniel@talera.co",
  headline: "Hire Expert LATAM Teams for Finance, Marketing & Operations",
  sub: "Get U.S.-level execution from verified LATAM specialists. Save 30-50% vs. hiring in the U.S. One accountable partner. Deploy in days.",
} as const;

export const locations = [
  "San Francisco",
  "Chicago",
  "Dallas",
  "Bogotá",
  "Mexico City",
  "Pune",
] as const;

export const heroReadouts = [
  { value: 50, prefix: "", suffix: "%", label: "cost savings vs. U.S. hiring", note: "typical range 30–50%" },
  { value: 7, prefix: "", suffix: " days", label: "to team deployment", note: "up to 1–2 weeks" },
  { value: 5, prefix: "", suffix: " functions", label: "available to hire", note: "choose what you need" },
] as const;

export const process = [
  {
    id: "01",
    title: "Tell us what you need",
    body: "Finance? Marketing? Data? Engineering? Or multiple functions. We assess your needs and match specialized talent.",
  },
  {
    id: "02",
    title: "We deploy a team in days",
    body: "Not months of hiring and ramping. Live, productive specialists in your timezone, ready to own the work.",
  },
  {
    id: "03",
    title: "We own the work end-to-end",
    body: "Clear SLAs, U.S. leadership, daily collaboration. You focus on strategy. We handle execution.",
  },
] as const;

export const services = [
  {
    code: "FIN",
    title: "Finance & Operations",
    summary: "FP&A, modeling and reporting run by people who have done it at institutional scale.",
    points: [
      "FP&A, budgeting, forecasting and valuations",
      "Financial modeling and M&A support",
      "Management reporting and dashboards",
      "Project finance analysis",
      "Capital strategy support",
    ],
  },
  {
    code: "MKT",
    title: "Marketing & Growth",
    summary: "Campaigns, content and demand programs executed end to end.",
    points: [
      "Multi-channel campaign execution",
      "Content production and scheduling",
      "Digital performance programs",
      "Brand transformation and market research",
      "Email marketing and engagement flows",
    ],
  },
  {
    code: "DAT",
    title: "Data & AI Operations",
    summary: "The structured, QA'd data layer that makes AI work in production.",
    points: [
      "AI training datasets with daily QA",
      "Data cleansing, structuring and labeling",
      "Power BI and Tableau dashboards",
      "AI workflow integration and enablement",
      "Automation and operational intelligence",
    ],
  },
  {
    code: "ENG",
    title: "Engineering & Technical",
    summary: "Builders and architects who extend your product and infrastructure.",
    points: [
      "Developers and solution architects",
      "Infrastructure and platform support",
      "Product delivery support",
      "Integration and automation engineering",
    ],
  },
  {
    code: "SUP",
    title: "Customer Support",
    summary: "Multilingual service teams aligned to your operating rhythm.",
    points: [
      "Inbound and outbound teams",
      "Multilingual service coverage",
      "Ticketing and operational alignment",
      "Escalation and QA workflows",
    ],
  },
] as const;

export const advantages = [
  {
    metric: "30–50%",
    title: "Predictable cost savings",
    body: "Institutional-grade output at a fraction of U.S. in-house cost, with no hidden ramp.",
  },
  {
    metric: "Same-day",
    title: "Real-time collaboration",
    body: "Nearshore teams in your time zone, with U.S. oversight on every deliverable.",
  },
  {
    metric: "SLA-backed",
    title: "Execution discipline",
    body: "Clear ownership, reporting and service levels so you always know the state of the work.",
  },
  {
    metric: "Days",
    title: "Fast deployment",
    body: "Teams live and productive within days, not the quarters a traditional hire takes.",
  },
  {
    metric: "100%",
    title: "Fully flexible",
    body: "Scale up or down, change functions, cancel anytime. No long-term contracts. You're in control.",
  },
] as const;

export const problem = {
  headline: "You're stuck choosing between two bad options",
  body: "Most companies either outsource to traditional BPOs and settle for inconsistent quality, or hire in the U.S. and watch labor costs eat into their margins. You're forced to choose between paying premium salaries or accepting lower-quality execution.\n\nThere's a better way: Get institutional-grade talent and execution from Latin America, delivering the quality you expect at a fraction of the cost of hiring in the U.S.",
} as const;

export const personas = [
  {
    title: "Growing SaaS Companies",
    body: "You're scaling fast but don't want to spend $150K+/year for finance & marketing roles.",
  },
  {
    title: "PE-Backed Portfolio Companies",
    body: "You're standardizing operations across 5–10 portfolio companies and need consistency.",
  },
  {
    title: "Mid-Market Operators",
    body: "You're replacing 3–5 different contractors/vendors with one accountable partner.",
  },
  {
    title: "Tech Companies Needing Specialists",
    body: "You need data engineers, financial modelers or marketing specialists on-demand.",
  },
] as const;

export type Metric = { value: string; label: string };
export type CaseStudy = {
  slug: string;
  badge: string;
  domain: string;
  title: string;
  challenge: string;
  primary: Metric;
  secondary: Metric[];
  bars: { label: string; fill: number }[];
  featured: boolean;
};

export const cases: CaseStudy[] = [
  {
    slug: "data-infrastructure-ai-training",
    badge: "Data & AI",
    domain: "Advanced Manufacturing",
    title: "Startup needed 4,000+ verified datapoints in 3 weeks",
    challenge:
      "An early-stage startup needed thousands of verified training datapoints, fast, to build its AI model.",
    primary: { value: "4,000+", label: "verified datapoints delivered" },
    secondary: [
      { value: "1 week", label: "to full productivity" },
      { value: "~50%", label: "cost savings vs. U.S. analysts" },
      { value: ">95%", label: "accuracy verification rate" },
    ],
    bars: [
      { label: "Accuracy", fill: 95 },
      { label: "Cost saved", fill: 50 },
      { label: "Speed", fill: 92 },
    ],
    featured: true,
  },
  {
    slug: "fintech-marketing-capital-turnaround",
    badge: "Marketing + Finance",
    domain: "FinTech Holding",
    title: "FinTech holding lacked brand discipline to raise capital",
    challenge:
      "A FinTech holding lacked brand discipline and investor-ready materials to raise its next round.",
    primary: { value: "$15M", label: "investment committed" },
    secondary: [
      { value: "$1M", label: "raised in 6 months" },
      { value: "5×", label: "LinkedIn growth (1.3K→5.3K)" },
      { value: "95%", label: "email deliverability" },
    ],
    bars: [
      { label: "Capital secured", fill: 100 },
      { label: "Audience", fill: 82 },
      { label: "Deliverability", fill: 95 },
    ],
    featured: true,
  },
  {
    slug: "energy-ma-valuation",
    badge: "Finance · M&A",
    domain: "LATAM Energy Group",
    title: "Energy group needed bankable valuation for acquisition",
    challenge:
      "A conglomerate needed a bankable valuation to move on a public tender offer with confidence.",
    primary: { value: "54%", label: "upside identified" },
    secondary: [
      { value: "3 weeks", label: "to completion" },
      { value: "COP 19,034", label: "fair value vs. 12,340 market" },
      { value: "M&A", label: "decision enabled" },
    ],
    bars: [
      { label: "Upside", fill: 54 },
      { label: "Turnaround", fill: 90 },
      { label: "Confidence", fill: 96 },
    ],
    featured: true,
  },
  {
    slug: "education-rebranding-expansion",
    badge: "Growth Operations",
    domain: "Global Education Group",
    title: "Education brand needed full marketing transformation",
    challenge:
      "A newly acquired education brand needed a full marketing transformation to grow enrollment.",
    primary: { value: "+103%", label: "new-customer growth (YoY)" },
    secondary: [
      { value: "10×", label: "lead generation (1.6K→16K)" },
      { value: "+93%", label: "revenue growth (YoY)" },
      { value: "50→80", label: "NPS improvement" },
    ],
    bars: [
      { label: "Customers", fill: 100 },
      { label: "Leads", fill: 100 },
      { label: "NPS", fill: 80 },
    ],
    featured: true,
  },
  {
    slug: "infrastructure-project-finance",
    badge: "Project Finance",
    domain: "European Infrastructure Fund",
    title: "Project finance model for a road concession",
    challenge:
      "A European debt fund needed a bankable valuation for a LATAM toll-road concession.",
    primary: { value: "14.99%", label: "equity IRR delivered" },
    secondary: [
      { value: "1.30×", label: "DSCR (bankable range)" },
      { value: "4 weeks", label: "to audit-ready model" },
    ],
    bars: [],
    featured: false,
  },
  {
    slug: "technology-credit-ma-synergy",
    badge: "Finance",
    domain: "Technology & Smart Devices",
    title: "Financial modeling for credit line & M&A synergy",
    challenge:
      "A scale-up needed a bank-approved model for a credit line and an M&A synergy case.",
    primary: { value: "+15%", label: "EBITDA synergy identified" },
    secondary: [
      { value: "40%", label: "faster reporting via automation" },
      { value: "Bank-approved", label: "reference model" },
    ],
    bars: [],
    featured: false,
  },
  {
    slug: "fintech-insurtech-transformation",
    badge: "Marketing + Finance",
    domain: "FinTech · InsurTech · E-commerce",
    title: "Marketing & financial transformation",
    challenge:
      "A multi-line group needed coordinated growth and capitalization to expand into the U.S.",
    primary: { value: "10×", label: "growth in awareness" },
    secondary: [
      { value: "+15%", label: "sales via email campaigns" },
      { value: "$1M + $10M", label: "bridge and LOI secured" },
    ],
    bars: [],
    featured: false,
  },
];

export const featuredCases = cases.filter((c) => c.featured);
export const libraryCases = cases;

export const nav = [
  { href: "#positioning", label: "Why Talera" },
  { href: "#process", label: "How it works" },
  { href: "#coverage", label: "Coverage" },
  { href: "#results", label: "Results" },
  { href: "#who-this-is-for", label: "Is this for you?" },
  { href: "#contact", label: "Contact" },
] as const;
