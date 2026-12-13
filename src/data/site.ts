// =========================================================================
// Webmaister central content & metadata source.
// One place for NAP, services, case studies and FAQ so that page copy and
// structured data (JSON-LD) never drift apart.
// =========================================================================

export const site = {
  name: "Webmaister",
  legalName: "Webmaister",
  tagline: "Webbureau in Rotterdam",
  url: "https://www.webmaister.io",
  email: "hello@webmaister.io",
  phone: "+31 10 307 2175",
  phoneHref: "+31103072175",
  whatsapp: "+31 6 43187444",
  whatsappHref: "31643187444", // wa.me format: country code + number, no + or leading 0
  kvk: "87478889",
  streetAddress: "Galvanistraat 1965",
  postalCode: "3029 AD",
  city: "Rotterdam",
  region: "Zuid-Holland",
  country: "NL",
  areaServed: ["Rotterdam", "Zuid-Holland", "Nederland"],
  founder: "Junalda Meiland",
  founded: "2023",
  deliveryTime: "2 tot 4 weken",
  // Geo-coördinaten van Galvanistraat 1965, 3029 AD Rotterdam.
  geo: { lat: "51.911964", lng: "4.430999" },
  // ---- One canonical positioning line, used in schema, footer, about & meta. ----
  description:
    "Webmaister is a Rotterdam web agency building websites, lead generation and AI automation for growing businesses.",
  descriptionNL:
    "Webmaister is een webbureau in Rotterdam dat websites, leadgeneratie en AI-automatisering bouwt voor groeiende bedrijven.",
  social: {
    linkedin: "https://www.linkedin.com/company/112275381/",
    instagram: "https://www.instagram.com/webmaister.io",
  },
};

export const nav = [
  { label: "Services", href: "/solutions/" },
  { label: "Our Approach", href: "/#approach" },
  { label: "Work", href: "/success-stories/" },
  { label: "About", href: "/about/" },
];

// ---- Bilingual navigation (NL default at /, EN under /en/). ----
export const navNL = [
  { label: "Diensten", href: "/diensten/" },
  { label: "Cases", href: "/cases/" },
  { label: "Gids", href: "/gids/" },
  { label: "Over ons", href: "/over-ons/" },
  { label: "Contact", href: "/contact/" },
];
export const navEN = [
  { label: "Services", href: "/en/solutions/" },
  { label: "Work", href: "/en/work/" },
  { label: "About", href: "/en/about/" },
  { label: "Contact", href: "/en/contact/" },
];
export const ctaNL = { label: "Plan een gesprek", href: "/contact/" };
export const ctaEN = { label: "Let's Talk Growth", href: "/en/contact/" };

export const ctaPrimary = { label: "Let's Talk Growth", href: "/contact/" };
export const ctaSecondary = { label: "Explore Our Services", href: "/solutions/" };

// Testimonials. Quotes are placeholders until the client confirms the exact
// wording; the Testimonials component only renders entries with confirmed:true,
// so no self-written or unconfirmed quote is ever shown (and no Review schema).
export const testimonials = [
  { name: "Esther Macnack", role: "Oprichter", company: "Queenly Events", caseSlug: "queenly-events", quote: "[INVULLEN: echte, bevestigde quote van Esther Macnack]", confirmed: false },
  { name: "Gabriel Snijders", role: "Oprichter", company: "Capture the Moment Solutions", caseSlug: "capture-the-moment-solutions", quote: "[INVULLEN: echte, bevestigde quote van Gabriel Snijders]", confirmed: false },
  { name: "Esther Macnack", role: "Oprichter", company: "Hope & Love Foundation", caseSlug: "hope-love-foundation", quote: "[INVULLEN: echte, bevestigde quote van Esther Macnack]", confirmed: false },
];

// ---- The three pillars (ecosystem) ----
export const pillars = [
  {
    id: "digital-presence",
    name: "Digital Presence",
    short: "Premium websites that build trust and generate leads.",
    icon: "globe",
    outcome: "A site customers trust in seconds and one that turns visitors into qualified leads.",
  },
  {
    id: "growth-systems",
    name: "Growth Systems",
    short: "SEO, conversion optimization and customer-acquisition systems.",
    icon: "trend",
    outcome: "A predictable engine that brings the right customers to you, month after month.",
  },
  {
    id: "brainy",
    name: "Brainy AI & Automation",
    short: "AI that automates repetitive work and helps you scale without extra hires.",
    icon: "spark",
    outcome: "A digital employee that handles the busywork 24/7 so your team can focus on growth.",
  },
];

// ---- The modern business problem ----
export const problems = [
  { title: "Your website doesn't generate leads", text: "Beautiful, maybe but it isn't turning visitors into conversations or customers." },
  { title: "Processes are still manual", text: "Quotes, follow-ups and admin eat the hours that should go into growth." },
  { title: "Customers wait too long", text: "Slow replies cost trust and revenue while competitors answer instantly." },
  { title: "Teams waste time on repetitive work", text: "Skilled people stuck doing copy-paste tasks a system should handle." },
  { title: "Growth depends entirely on people", text: "Every new customer means more headcount so scaling stays expensive and fragile." },
];

// ---- Growth framework ----
export const framework = [
  { step: "01", name: "Discover", text: "We map your customers, funnel and bottlenecks to find the highest-leverage growth opportunities." },
  { step: "02", name: "Build", text: "We design a premium, fast digital foundation engineered to convert and built to last." },
  { step: "03", name: "Automate", text: "Brainy takes over repetitive work lead capture, support, follow-ups and admin 24/7." },
  { step: "04", name: "Scale", text: "We optimize with real data so results compound and growth no longer depends on headcount." },
];

// ---- What Brainy does ----
export const brainyCapabilities = [
  { title: "Capture & qualify leads", text: "Greets every visitor, asks the right questions and routes hot leads to your team automatically." },
  { title: "Answer questions 24/7", text: "Instant, accurate answers from your own knowledge base, day or night, in any language." },
  { title: "Book appointments & follow-ups", text: "Schedules calls, sends reminders and never lets a lead go cold." },
  { title: "Generate content", text: "Drafts on-brand copy, emails and product descriptions in minutes, not days." },
  { title: "Analyze business data", text: "Turns scattered numbers into clear answers you can act on." },
  { title: "Automate admin work", text: "Handles repetitive back-office tasks so your team reclaims hours every week." },
];

// ---- Solutions catalogue ----
export const solutionGroups = [
  {
    id: "digital-presence",
    name: "Digital Presence",
    tag: "Build trust. Generate leads.",
    icon: "globe",
    intro: "A premium website is your hardest-working salesperson. We build digital foundations that load instantly, look world-class and turn visitors into customers.",
    items: [
      { name: "Premium Website Design", outcome: "Win trust in seconds and convert more visitors with a fast, elegant site engineered around your customer's journey." },
      { name: "Website Redesign", outcome: "Modernize an outdated site into a credibility and conversion engine without losing your existing SEO." },
      { name: "Website Maintenance", outcome: "Stay fast, secure and up to date with proactive care, so your site never costs you a customer." },
    ],
  },
  {
    id: "growth-systems",
    name: "Growth Systems",
    tag: "Predictable customer acquisition.",
    icon: "trend",
    intro: "Traffic is only useful when it becomes revenue. We build acquisition and conversion systems that bring the right customers to you and turn them into buyers.",
    items: [
      { name: "SEO", outcome: "Get found by customers actively searching in Rotterdam and beyond, and own the rankings that drive demand." },
      { name: "Conversion Optimization", outcome: "Turn more of your existing traffic into leads and sales often the fastest ROI in your entire funnel." },
      { name: "Lead Generation Systems", outcome: "A reliable pipeline of qualified leads, captured and nurtured automatically instead of by chance." },
    ],
  },
  {
    id: "brainy",
    name: "Brainy AI Solutions",
    tag: "Your digital employee, working 24/7.",
    icon: "spark",
    intro: "Brainy is the intelligent layer that runs the work you'd otherwise hire for sales, support, admin and operations around the clock, at a fraction of the cost.",
    items: [
      { name: "AI Assistants", outcome: "A digital team member that handles routine work across sales, service and operations 24/7." },
      { name: "AI Customer Support", outcome: "Instant, accurate answers that delight customers and cut support load and response times." },
      { name: "AI Lead Qualification", outcome: "Every inbound lead engaged, qualified and routed in seconds so your team only talks to buyers." },
      { name: "AI Knowledge Bases", outcome: "Your company's expertise, searchable in plain language for customers and staff alike." },
      { name: "AI Content Generation", outcome: "On-brand content at scale: pages, emails, descriptions and posts produced in minutes." },
      { name: "Business Process Automation", outcome: "Connect your tools and let the repetitive work run itself, eliminating manual handoffs and errors." },
    ],
  },
];

// ---- Success stories / case studies ----
// Authentic transformation stories. Intentionally qualitative: we describe the
// challenge, strategic thinking and brand/digital transformation rather than
// inventing statistics.
type CaseStudy = {
  slug: string;
  company: string;
  industry: string;
  cardIndustry: string;
  cardText: string;
  headline: string;
  challenge: string;
  solutionIntro: string;
  solutionPoints: string[];
  outcome: string;
  quote?: string;
  website?: { label: string; href: string };
  founders?: { name: string; href: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "valtrax-energy",
    company: "Valtrax Energy",
    industry: "Physical Energy & Commercial Intermediation",
    cardIndustry: "Physical Energy",
    cardText: "A website for findability in AI, a starter page as the shortest route to revenue, and a LinkedIn acquisition campaign.",
    headline: "A Website Built for Findability in AI",
    challenge:
      "Valtrax Energy connects professional buyers and suppliers of physical energy products. Thom van Welie is the point of contact. The company needed a website that AI systems can find and understand, a short path from a first visit to a commercial enquiry, and a LinkedIn acquisition campaign around that offer.",
    solutionIntro:
      "Webmaister designed and built the digital foundation around findability and a direct route to business. The work includes:",
    solutionPoints: [
      "A website built for findability in AI",
      "A starter page at /start as the shortest route to revenue",
      "A LinkedIn acquisition campaign that restarts on 1 January 2027",
      "Clear positioning for commercial intermediation",
      "A direct path from interest to an enquiry",
    ],
    outcome:
      "Valtrax Energy now has a website built so AI systems can find and understand the company, and a starter page that gives buyers and suppliers the shortest route to revenue. The LinkedIn acquisition campaign is in place and restarts on 1 January 2027.",
    website: { label: "valtraxenergy.com", href: "https://valtraxenergy.com" },
    founders: [
      { name: "Thom van Welie", href: "https://www.linkedin.com/in/thom-van-welie-565310403" },
    ],
  },
  {
    slug: "inwardout",
    company: "InWardOUT",
    industry: "Coaching and Bodywork for Leaders",
    cardIndustry: "Coaching",
    cardText: "A new website, a start page with a contact form and a free introductory conversation, and an acquisition system being set up.",
    headline: "A New Website and a Direct Path to a First Conversation",
    challenge:
      "InWardOUT offers coaching and bodywork for leaders, with Jan Leyssens as the point of contact, and is based in Belgium. The practice needed a new website, a single page where someone can send a message or book a free introductory conversation, and an acquisition system around that presence.",
    solutionIntro:
      "Webmaister designed and built the new presence, and is setting up the acquisition system around it. The work includes:",
    solutionPoints: [
      "A new website, live since the week of 30 November 2026",
      "An onepager at /start with a contact form",
      "A free introductory conversation via Calendly",
      "An acquisition system, now being set up",
    ],
    outcome:
      "The new InWardOUT website has been live since the week of 30 November 2026. Visitors can use the onepager at /start to send a message or book a free introductory conversation via Calendly. Webmaister is setting up the acquisition system around this.",
    website: { label: "inwardout.life", href: "https://www.inwardout.life" },
    founders: [
      { name: "Jan Leyssens", href: "https://www.linkedin.com/in/jan-leyssens-a467a54a" },
    ],
  },
  {
    slug: "nursitree",
    company: "NursiTree",
    industry: "Urban Greening & Green Infrastructure",
    cardIndustry: "Green Infrastructure",
    cardText: "A website, landing page and blog for a reusable tree bunker, plus a content bot that keeps publishing in NursiTree's own voice.",
    headline: "A Premium Digital Home for the Future of Urban Trees",
    challenge:
      "Gerbrand van de Weerd is the contact person at NursiTree. Founded in 2024, NursiTree (a name that fuses Nursery, City and Tree) introduces a reusable tree bunker that lets trees thrive in dense urban environments while capturing rainwater and cooling city streets. A concept this new has to be understood and trusted in seconds by municipalities, urban planners and landscaping partners. NursiTree needed a digital platform that could explain the innovation clearly and present the company with the credibility its mission deserves.",
    solutionIntro:
      "Webmaister designed and developed a modern digital platform that makes an innovative, technical product easy to understand and inspires confidence. The work includes:",
    solutionPoints: [
      "Clear storytelling for an innovative product",
      "A strong, sustainable brand identity",
      "A website, a landing page and a blog",
      "Mobile first design",
      "Fast loading performance",
      "SEO ready architecture",
      "Scalable infrastructure for future growth",
      "A content bot built on five approved blogs, which writes new blogs and turns them into LinkedIn posts in NursiTree's own voice",
    ],
    outcome:
      "NursiTree now has a digital foundation that matches the ambition of its mission: greener, more climate resilient cities. The website, landing page and blog explain the tree bunker with clarity and present NursiTree as a credible partner for municipalities and urban planners. A content bot, built on five approved blogs, writes new blogs and turns them into LinkedIn posts in NursiTree's own voice, so the company can keep publishing without writing everything itself.",
    quote: "Growth starts with credibility. Before you can scale, people need to trust you.",
    website: { label: "nursitree.com", href: "https://www.nursitree.com" },
    founders: [
      { name: "Gerbrand van de Weerd", href: "https://www.linkedin.com/in/gerbrand-van-de-weerd/" },
    ],
  },
  {
    slug: "queenly-events",
    company: "Queenly Events",
    industry: "Luxury Events & Wedding Planning",
    cardIndustry: "Luxury Events",
    cardText: "Transforming a boutique event brand into a premium digital experience.",
    headline: "Elevating a Boutique Brand into a Premium Experience",
    challenge:
      "Queenly Events delivered beautiful events but their online presence did not fully communicate the premium quality of their work. Potential clients needed to immediately feel confidence, elegance and professionalism.",
    solutionIntro:
      "Webmaister reimagined the digital experience around luxury, trust and emotion. The new platform focuses on:",
    solutionPoints: [
      "Premium storytelling",
      "Elegant visual presentation",
      "Luxury positioning",
      "Conversion-focused inquiries",
      "Mobile optimization",
      "Strong brand consistency",
    ],
    outcome:
      "Queenly Events now has a digital presence that reflects the quality and sophistication of the experiences they create. The website supports their goal of attracting higher-value clients and strengthening their market position.",
    quote: "Luxury is not about saying you're premium. It's about making people feel it.",
    website: { label: "queenlyevents.nl", href: "https://queenlyevents.nl" },
    founders: [
      { name: "Esther Macnack", href: "https://www.linkedin.com/in/esther-macnack-1a0332296/" },
    ],
  },
  {
    slug: "capture-the-moment-solutions",
    company: "Capture the Moment Solutions",
    industry: "Visual Storytelling & Content Creation",
    cardIndustry: "Visual Storytelling",
    cardText: "Turning a creative vision into a strategic visual storytelling platform.",
    headline: "A Premium Digital Platform for Strategic Visual Storytelling",
    challenge:
      "Founded by Gabriel, Capture the Moment Solutions had a strong creative vision and real talent for visual storytelling, but the offer lived mostly in a portfolio rather than in a structured online platform. The services spanned real estate photography and videography, personal branding and broader business content creation, so the website had to present multiple offers with clarity instead of overwhelming visitors. The real challenge was positioning: Capture the Moment Solutions needed to be seen as a premium storytelling partner that builds trust and long-term brand growth, not just another photographer or videographer for hire.",
    solutionIntro:
      "Webmaister turned Gabriel's creative vision into a clear, premium platform with structure, positioning and conversion logic. The website was designed and developed with:",
    solutionPoints: [
      "Clear positioning for multiple services",
      "A premium visual storytelling identity",
      "Dedicated pages for real estate and content creation",
      "Portfolio structure for photography and video work",
      "Mobile-first design",
      "SEO-ready architecture",
      "Conversion-focused calls to action",
      "Google Business Profile support",
      "Scalable structure for future growth",
    ],
    outcome:
      "Capture the Moment Solutions now has a professional digital foundation that clearly presents Gabriel's services, story, process and portfolio. Visitors immediately understand the value of his work, the platform gives them the confidence to reach out, and the structure supports lead generation for both real estate and content-creation clients, ready to scale as the business grows.",
    quote: "Trust starts before the first conversation. A strong digital foundation makes your work easier to believe, understand and buy.",
    website: { label: "capturethemomentsolutions.nl", href: "https://capturethemomentsolutions.nl" },
    founders: [
      { name: "Gabriel Snijders", href: "https://www.linkedin.com/in/gabriel-snijders-2956461bb/" },
    ],
  },
  {
    slug: "hope-love-foundation",
    company: "Hope & Love Foundation",
    industry: "Nonprofit & Children's Foundation",
    cardIndustry: "Nonprofit",
    cardText: "Giving a children's foundation a digital home as warm and hopeful as its mission.",
    headline: "A Digital Home Built on Hope and Trust",
    challenge:
      "Founded by Esther Macnack, Hope & Love Foundation exists to help children growing up in poverty, broken families and hard circumstances discover who they are, what they are worth, and that they belong. A mission this personal has to be felt in seconds, not just read. The foundation needed a digital home that could carry the warmth and hope of its work, explain its programs with clarity, and give donors, partners and families the confidence to get involved.",
    solutionIntro:
      "Webmaister designed and developed a warm, trustworthy platform that turns a deeply human mission into a clear, moving experience. The website was built with:",
    solutionPoints: [
      "A warm, emotive brand identity",
      "Clear storytelling of the mission and programs",
      "A donation-ready structure that invites giving",
      "Mobile-first design",
      "SEO-ready architecture",
      "A scalable base for campaigns and mission trips",
    ],
    outcome:
      "Hope & Love Foundation now has a digital home that feels as warm and hopeful as its mission. The platform makes the impact easy to understand, presents its programs and values with clarity, and gives donors and partners the confidence to support the work, ready to grow with every new campaign and mission trip.",
    quote: "People give to a mission they can feel. Clarity and warmth turn belief into support.",
    website: { label: "hopelovefoundation.nl", href: "https://hopelovefoundation.nl" },
    founders: [
      { name: "Esther Macnack", href: "https://www.linkedin.com/in/esther-macnack-1a0332296/" },
    ],
  },
];

// ---- Instagram self-segmentation landing page (/start/) + subpages
// (/start/[slug]/). Visitors pick the buyer type that fits them. ----
export const startOptions = [
  {
    slug: "website",
    choice: "I need a website",
    service: "Starter Website / One-Pager",
    priceLine: "€500 setup + €150/mo",
    benefit: "A professional online presence to get your business started.",
    cta: "Get my website",
    title: "Starter Website: a professional online presence | Webmaister",
    description:
      "A professional, simple website that gets your business online and taken seriously. €500 setup + €150/month. Let's talk.",
    price: "€500",
    priceNote: "setup + €150/month",
    lead: "A professional, simple website that gets your business online and taken seriously.",
    forText:
      "For entrepreneurs who need a professional, simple website without a large upfront investment.",
    problem:
      "You don't have a proper website yet, or your current one holds you back. You need to look credible online without committing to a big project.",
    includes: [
      "A focused one-page website",
      "Mobile-first, fast-loading design",
      "Your story, services and contact in one clear flow",
      "A clear call-to-action",
      "SEO-ready foundations",
      "Ongoing maintenance",
    ],
  },
  {
    slug: "upgrade",
    choice: "My website needs to drive growth",
    service: "Growth Website",
    priceLine: "€2,700 setup + €300/mo",
    benefit: "A strategic website built to turn visitors into customers.",
    cta: "Upgrade my website",
    title: "Growth Website: turn visitors into customers | Webmaister",
    description:
      "A strategic website redesign built to turn visitors into customers. €2,700 setup + €300/month. Let's talk.",
    price: "€2,700",
    priceNote: "setup + €300/month",
    lead: "A strategic website redesign built to turn visitors into customers.",
    forText:
      "For established businesses whose current website no longer reflects their quality, positioning or ambitions.",
    problem:
      "Your website gets visitors but too few become inquiries, and it no longer matches where your business is today.",
    includes: [
      "Strategic website redesign",
      "Clear positioning and messaging",
      "Conversion-focused structure",
      "SEO foundations",
      "Ongoing maintenance and optimization",
    ],
    note: "The monthly fee covers website-related support and optimization, not full business growth management.",
  },
  {
    slug: "strategy-session",
    choice: "I need a business strategy",
    service: "Business Strategy Session",
    priceLine: "€350 one-time",
    benefit: "Get clarity on your next move before investing in growth.",
    cta: "Book a strategy session",
    title: "Business Strategy Session: get strategic clarity | Webmaister",
    description:
      "A focused strategic session to get clarity on your next move before you invest in growth. €350 one-time. Book a session.",
    price: "€350",
    priceNote: "one-time",
    lead: "A focused strategic session to get clarity on your next move before you invest in growth.",
    forText:
      "For entrepreneurs who need professional guidance on positioning, business models, customer acquisition or growth opportunities.",
    problem:
      "You're not sure where to invest next, and you want an expert perspective before committing time and budget.",
    includes: [
      "A focused strategic consultation",
      "Analysis of current business challenges",
      "Identification of growth opportunities",
      "Practical recommendations and next steps",
    ],
    note: "This is a standalone advisory session, not an ongoing service.",
  },
  {
    slug: "growth",
    choice: "I need more customers and leads",
    service: "Growth & Lead Generation",
    priceLine: "2 packages · from €300/mo",
    benefit: "Build a predictable system for sustainable business growth.",
    cta: "Discuss my growth",
    title: "Growth & lead generation: two packages to bring in customers | Webmaister",
    description:
      "Two clear ways to get more customers and leads: Growth Essentials at €300/month, or the done-for-you Growth Partnership at €2,700 setup + €1,600/month. Let's talk.",
    lead: "Two clear ways to get more customers and leads. Start light, or let us build and run the whole acquisition engine for you.",
    forText:
      "For established businesses that want to move beyond referrals and inconsistent customer acquisition.",
    problem:
      "Your growth depends too much on referrals and chance, and you want a system that brings in the right customers consistently.",
    // Two packages, priced so the choice is a no-brainer: Essentials is a
    // low-risk, month-to-month entry; the Partnership builds the full system
    // once (€2,700 setup) and then runs it (€1,600/mo).
    packages: [
      {
        name: "Growth Essentials",
        tagline: "Steady leads, lighter touch.",
        price: "€300",
        priceNote: "per month",
        setup: "€2,700 one-time setup",
        terms: "Month-to-month after setup",
        forWho: "A lower-cost way to keep your customer acquisition improving every month.",
        includes: [
          "Lead generation and acquisition support",
          "Monthly funnel and conversion optimization",
          "Positioning and offer feedback",
          "Performance tracking and reporting",
        ],
        cta: "Start with Essentials",
      },
      {
        name: "Growth Partnership",
        tagline: "A done-for-you acquisition engine.",
        price: "€1,600",
        priceNote: "per month",
        setup: "€2,700 one-time setup",
        setupIncludes:
          "We build your acquisition system once: positioning, offer, funnel, campaigns and automation, set up and ready to bring in customers.",
        terms: "Minimum 6 months",
        popular: true,
        forWho: "The full system, built and run for you until the right customers come in predictably.",
        includesLabel: "Everything in Essentials, plus:",
        includes: [
          "A dedicated growth strategist",
          "Active campaign and acquisition management",
          "Full business and growth strategy",
          "Sales funnel optimization",
          "Recurring revenue opportunities",
          "Performance reviews and strategic guidance",
        ],
        valueNote: "For most businesses, a single new customer covers the monthly fee.",
        cta: "Build my growth engine",
      },
    ],
    guarantee: {
      title: "6-month results guarantee",
      text: "Both packages start with the same €2,700 setup, and it's protected. We agree on clear, measurable goals before we start. If we don't deliver them within six months, you get your €2,700 setup fee back, based on the goals we document together. That's how sure we are it works.",
    },
    note: "This is a business growth and acquisition service, not a website development package. Website development, advertising budgets and third-party tools are not automatically included.",
  },
  {
    slug: "not-sure",
    choice: "I'm not sure what I need",
    service: "Let's figure it out together",
    priceLine: "",
    benefit: "Tell us where your business stands, and we'll help you identify the right next step.",
    cta: "Help me choose",
    title: "Not sure what you need? Let's figure it out | Webmaister",
    description:
      "Tell us where your business stands and we'll help you identify the right next step. A short, no-pressure conversation.",
    lead: "Tell us where your business stands, and we'll help you identify the right next step.",
    forText:
      "For anyone who knows they want to grow but isn't sure which service fits best.",
    problem:
      "You know your business could do better online, but you're not sure whether you need a website, a strategy session, or a growth partnership.",
    includes: [
      "A short, no-pressure conversation",
      "We look at where your business stands",
      "We point you to the right next step",
    ],
  },
];

// ---- FAQ (powers FAQPage schema + Contact/Home copy) ----
export const faqs = [
  {
    q: "Is Webmaister a web design agency?",
    a: "Not only. Webmaister is a Rotterdam web agency that builds websites, lead generation and AI automation for growing businesses. We build the complete digital foundation that helps a business attract and convert customers, not just a website.",
  },
  {
    q: "What is Brainy?",
    a: "Brainy is the intelligent AI layer behind Webmaister. It works like a digital employee: capturing and qualifying leads, answering customer questions 24/7, booking appointments, generating content, analyzing data and automating administrative work so businesses scale without hiring extra staff.",
  },
  {
    q: "Do you work with businesses in Rotterdam?",
    a: "Yes. Webmaister is based in Rotterdam and works with ambitious businesses across Rotterdam, Zuid-Holland and the wider Netherlands, as well as remotely. We offer local expertise in website design, SEO and AI automation for the Rotterdam market.",
  },
  {
    q: "How is this different from hiring more staff?",
    a: "Instead of adding headcount to handle repetitive work, Brainy automates it 24/7 at a fraction of the cost. Your existing team is freed to focus on high-value work, and your capacity scales without your payroll scaling with it.",
  },
  {
    q: "What does a project look like?",
    a: "We follow a simple four-step framework: Discover (map your funnel and bottlenecks), Build (a premium, fast digital foundation), Automate (deploy Brainy on the repetitive work), and Scale (optimize with real data so results compound).",
  },
  {
    q: "How do we get started?",
    a: "Book a free Growth Strategy Call. We'll review your current setup, identify the highest-leverage opportunities and outline a clear plan to attract more customers, automate work and grow.",
  },
];

// ---- Solutions-page FAQ (answer-first, powers a second FAQPage) ----
export const solutionsFaqs = [
  {
    q: "What does a premium website include?",
    a: "A premium website from Webmaister is a fast, mobile-first, conversion-focused platform with clear positioning, strong branding, SEO-ready architecture and the structure to grow with your business. It is built to win trust in seconds and turn visitors into qualified leads, not just to look good.",
  },
  {
    q: "Is Brainy a chatbot?",
    a: "No. Brainy is an AI layer that works like a digital employee: it captures and qualifies leads, answers customer questions 24/7, books appointments and follow-ups, generates content and automates administrative work. The goal is to remove repetitive work so your team can focus on growth, not to bolt a chatbot onto your site.",
  },
  {
    q: "How long does a project take?",
    a: "A focused website typically takes a few weeks; growth systems and AI automation are then layered on in stages. We start with the highest-leverage work first so you see value early, then build out from there. Exact timing depends on scope, which we map in the first strategy call.",
  },
  {
    q: "What does it cost?",
    a: "It depends on what you need: a website, growth and SEO systems, AI automation, or a combination. We scope each project to your goals and budget and give you a clear quote up front. The fastest way to a price is a free Growth Strategy Call, where we map the work and the expected return.",
  },
  {
    q: "Do you only work with businesses in Rotterdam?",
    a: "Webmaister is based in Rotterdam and knows the local market, but we work with ambitious businesses across Zuid-Holland, the wider Netherlands and remotely. The same approach applies wherever you are.",
  },
  {
    q: "Can you improve our existing website instead of rebuilding it?",
    a: "Often, yes. We can redesign or optimize an existing site, add growth and SEO systems, or connect AI automation to what you already have. We start with where you want to go and recommend the smallest change that gets you there.",
  },
];

// ---- Dutch local landing pages (hybrid i18n: English site + NL pages for
// local commercial keywords). Rendered by src/pages/nl/[slug].astro in nl. ----
export const nlLandings = [
  {
    slug: "website-laten-maken-rotterdam",
    keyword: "Website laten maken Rotterdam",
    title: "Website laten maken in Rotterdam · Premium webdesign",
    description:
      "Website laten maken in Rotterdam? Webmaister bouwt premium, razendsnelle en conversiegerichte websites die vertrouwen wekken en klanten opleveren. Plan een gratis strategiegesprek.",
    h1: "Website laten maken in Rotterdam",
    lead:
      "Een premium, razendsnelle website die in seconden vertrouwen wekt en bezoekers omzet in klanten.",
    intro: [
      "Een website is je hardst werkende verkoper. Toch is een mooie website alleen niet genoeg: hij moet snel zijn, vertrouwen wekken en bezoekers omzetten in aanvragen. Daar bouwen wij voor.",
      "Webmaister ontwerpt en bouwt premium websites voor ambitieuze ondernemers in Rotterdam en omgeving. We beginnen niet bij het ontwerp, maar bij waar jouw bedrijf naartoe wil, en bouwen daar de digitale fundering omheen.",
    ],
    includesTitle: "Wat je krijgt",
    includes: [
      "Maatwerk design dat past bij jouw merk",
      "Mobiel-first en razendsnel (sterke Core Web Vitals)",
      "Conversiegericht: duidelijke route naar de aanvraag",
      "SEO-klaar opgebouwd voor vindbaarheid in Rotterdam",
      "Schaalbaar, zodat de site met je meegroeit",
      "Optioneel: onderhoud, SEO en AI-automatisering",
    ],
    faq: [
      { q: "Wat kost een website laten maken in Rotterdam?", a: "Dat hangt af van de omvang en je doelen. We stellen elk project samen op maat en geven vooraf een heldere offerte. De snelste manier naar een prijs is een gratis strategiegesprek, waarin we de scope en de verwachte opbrengst in kaart brengen." },
      { q: "Hoe lang duurt het om een website te bouwen?", a: "Een gerichte website staat doorgaans binnen enkele weken live. We starten met het meest waardevolle werk eerst, zodat je snel resultaat ziet, en bouwen daarna verder uit." },
      { q: "Kunnen jullie mijn bestaande website verbeteren?", a: "Vaak wel. We kunnen een bestaande site herontwerpen of optimaliseren, groei- en SEO-systemen toevoegen of AI-automatisering koppelen aan wat je al hebt." },
    ],
  },
  {
    slug: "seo-rotterdam",
    keyword: "SEO Rotterdam",
    title: "SEO Rotterdam · Hoger in Google met een groeisysteem",
    description:
      "SEO in Rotterdam waarmee klanten je vinden die actief zoeken. Webmaister bouwt een SEO- en conversiesysteem dat verkeer omzet in aanvragen. Plan een gratis gesprek.",
    h1: "SEO in Rotterdam",
    lead:
      "Word gevonden door klanten die nú zoeken, en zet dat verkeer om in aanvragen.",
    intro: [
      "Online zichtbaar zijn is niet hetzelfde als gevonden worden. Met de juiste SEO komen de mensen die actief zoeken in Rotterdam en omgeving bij jou terecht, en niet bij de concurrent.",
      "Webmaister bouwt SEO niet als losse trucjes, maar als een groeisysteem: technische basis, sterke content en conversie-optimalisatie die samen voor een voorspelbare stroom aanvragen zorgen.",
    ],
    includesTitle: "Onze aanpak",
    includes: [
      "Technische SEO: snelheid, structuur en indexatie",
      "Lokale SEO gericht op Rotterdam en Zuid-Holland",
      "Content die antwoord geeft op echte klantvragen",
      "Conversie-optimalisatie: meer aanvragen uit hetzelfde verkeer",
      "Heldere rapportage op wat telt: leads en omzet",
    ],
    faq: [
      { q: "Hoe snel zie ik resultaat met SEO?", a: "SEO is een investering die opbouwt. De eerste verbeteringen (techniek, conversie) merk je vaak snel; sterke organische posities groeien doorgaans over enkele maanden. We starten met de hoogste impact eerst." },
      { q: "Werken jullie alleen voor bedrijven in Rotterdam?", a: "We zitten in Rotterdam en kennen de lokale markt, maar werken met ambitieuze bedrijven in heel Zuid-Holland, de rest van Nederland en op afstand." },
      { q: "Wat kost SEO?", a: "Dat hangt af van je situatie en doelen. We scopen het werk op jouw budget en geven vooraf een duidelijke offerte. Plan een gratis gesprek voor een concreet voorstel." },
    ],
  },
  {
    slug: "ai-automatisering-rotterdam",
    keyword: "AI Automatisering Rotterdam",
    title: "AI Automatisering Rotterdam · Je digitale medewerker",
    description:
      "AI-automatisering voor bedrijven in Rotterdam. Brainy werkt als een digitale medewerker: leads kwalificeren, 24/7 vragen beantwoorden en administratie automatiseren. Plan een gesprek.",
    h1: "AI-automatisering in Rotterdam",
    lead:
      "Laat repetitief werk over aan Brainy, je digitale medewerker die 24/7 doorwerkt.",
    intro: [
      "Groeien hoeft niet te betekenen dat je meer mensen aanneemt. Met AI-automatisering laat je het terugkerende werk over aan een systeem dat dag en nacht doorwerkt, tegen een fractie van de kosten.",
      "Brainy is de intelligente laag achter Webmaister. Geen chatbot, maar een digitale medewerker die leads opvangt en kwalificeert, klantvragen 24/7 beantwoordt, afspraken inplant en administratie automatiseert, zodat jouw team zich op groei kan richten.",
    ],
    includesTitle: "Wat Brainy doet",
    includes: [
      "Leads opvangen en kwalificeren, automatisch",
      "24/7 klantvragen beantwoorden uit je eigen kennisbank",
      "Afspraken en opvolging inplannen",
      "Administratief werk en handmatige taken automatiseren",
      "Opschalen zonder dat je personeelskosten meegroeien",
    ],
    faq: [
      { q: "Is Brainy een chatbot?", a: "Nee. Brainy werkt als een digitale medewerker: leads kwalificeren, 24/7 vragen beantwoorden, afspraken inplannen en administratie automatiseren. Het doel is repetitief werk weghalen, niet een chatbot op je site plakken." },
      { q: "Waarmee kan ik beginnen?", a: "We beginnen met de ene taak die de meeste tijd of de meeste leads kost, bewijzen de waarde, en breiden daarna uit. Kleine, opeenstapelende winst werkt beter dan één grote risicovolle ingreep." },
      { q: "Werkt dit ook voor mijn type bedrijf?", a: "AI-automatisering is breed toepasbaar, van dienstverleners tot e-commerce. In een gratis gesprek kijken we welke taken bij jou het meeste opleveren." },
    ],
  },
];
