const courses = [
  {
    id: "data-analytics",
    title: "AI for Data Analytics",
    liveEnrollment: true,
    description: "From statistics basics to testing, visualisation and reporting",
    blurb: "From statistics basics to testing, visualisation and reporting",
    k: -14,
    tiers: [
      {
        name: "Basic",
        details: "6 modules",
        modules: [
          { title: "Basics of statistics", description: "Why statistics matter for data analytics" },
          { title: "Data objectives", description: "Start with the outcome: defined, undefined or experimental" },
          { title: "Types of data and validation", description: "Primary, secondary, tertiary, mass and synthetic data; validation process" },
          { title: "Choosing your approach", description: "Data mix, confidence intervals, what different industries need" },
          { title: "AI for data collection and automation", description: "How AI helps collect data and automate incoming data" },
          { title: "Prompting guide for data questions", description: "Beginner’s guide to prompting AI for data analysis" },
        ],
        prices: [
          { format: "Self-paced", amount: "₹800" },
          { format: "Live", amount: "₹2,000" },
        ],
      },
      {
        name: "Advanced",
        details: "6 modules",
        modules: [
          { title: "Data visualisation in depth", description: "Which stage to visualise at, and how" },
          { title: "Basics of testing", description: "Main focus: hypothesis testing" },
          { title: "Causation and correlation", description: "How to query and prompt AI about them" },
          { title: "Privacy, bias and checking AI output", description: "Responsible use of AI in analytics" },
          { title: "DPDP Act", description: "India’s Digital Personal Data Protection Act for data analytics" },
          { title: "Data reporting", description: "Story flow: what to focus on and what to leave out, before the dashboard or report" },
        ],
        // bonus: { title: "Data presentation", description: "Presenting data findings" },
        prices: [
          { format: "Self-paced", amount: "₹2,500" },
          { format: "Live", amount: "₹6,000" },
        ],
      },
      {
        name: "Guided cohort",
        details: "Weekly mentorship",
        modules: [
          { title: "Full guidance", description: "The whole programme is taught with full guidance" },
          { title: "Project implementation", description: "You implement a real project during the cohort" },
          { title: "Weekly mentorship", description: "At least one mentorship session every week during the project" },
        ],
        prices: [{ format: "Per learner", amount: "₹10,000" }],
      },
    ],
  },
  {
    id: "sales",
    title: "AI for Sales",
    liveEnrollment: true,
    description: "AI across the sales funnel, CRM, pricing and sales metrics",
    blurb: "AI across the sales funnel, CRM, pricing and sales metrics",
    k: -28,
    tiers: [
      {
        name: "Basic",
        details: "6 modules",
        modules: [
          { title: "How AI is changing sales", description: "How the sales world has changed" },
          { title: "The sales value chain", description: "Prospecting, pre-sales, closing, post-sales and repeat business" },
          { title: "AI across the funnel, part 1", description: "Prospecting and pre-sales: lead research, ideal customer profiles, outreach" },
          { title: "AI across the funnel, part 2", description: "Closing and post-sales: call prep, objection handling, follow-ups, retention" },
          { title: "Channels that work", description: "Which channels suit which businesses and industries: LinkedIn, WhatsApp, email, calls" },
          { title: "Prompting and scheduling guide for sales", description: "Ready-made prompts and scheduling for sales tasks" },
        ],
        prices: [
          { format: "Self-paced", amount: "₹1,500" },
          { format: "Live", amount: "₹3,500" },
        ],
      },
      {
        name: "Advanced",
        details: "6 modules",
        modules: [
          { title: "CRM, automation and forecasting with AI", description: "With a light look at forecasting, where AI is still limited" },
          { title: "Pricing", description: "Cost-based to value-based pricing by sector and industry, and how AI helps" },
          { title: "Relationship mapping with AI", description: "Powering and mapping key relationships" },
          { title: "AI sales tools from free to paid", description: "How the tools integrate to power sales" },
          { title: "Market research and lateral expansion", description: "Adapting what you sell for new industries" },
          { title: "Sales metrics investors look for", description: "Customer lifetime value, retention, engagement" },
        ],
        prices: [
          { format: "Self-paced", amount: "₹4,500" },
          { format: "Live", amount: "₹8,000" },
        ],
      },
    ],
  },
  {
    id: "finance",
    title: "AI for Finance",
    liveEnrollment: true,
    description: "Accounting processes, automation, reporting and compliance",
    blurb: "Accounting processes, automation, reporting and compliance",
    k: -14,
    tiers: [
      {
        name: "Basic",
        details: "6 modules",
        modules: [
          { title: "How AI is changing finance" },
          { title: "Personal and organisational AI assistants", description: "How both complete the loop in an AI accounting system" },
          { title: "Process engineering for AI", description: "Main accounting heads and mapping each with AI; finance basics" },
          { title: "Documentation process flow", description: "Understand the flow, then map and accelerate it" },
          { title: "Data sourcing and databases", description: "Data aggregation, connections and analytics with AI" },
          { title: "Prompting guide for finance", description: "Plus checking AI’s numbers" },
        ],
        prices: [
          { format: "Self-paced", amount: "₹800" },
          { format: "Live", amount: "₹2,000" },
        ],
      },
      {
        name: "Advanced",
        details: "6 modules",
        modules: [
          { title: "Bookkeeping and reconciliation automation", description: "Sorting expenses, matching invoices, reconciling accounts" },
          { title: "Budgeting and cash flow tracking", description: "Focus on tracking rather than forecasting, where AI is still weak" },
          { title: "Financial analysis and MIS reporting", description: "Ratios, trends, management reports" },
          { title: "Compliance and audit with AI", description: "GST, TDS, audit readiness" },
          { title: "Fraud and anomaly detection", description: "Spotting unusual transactions and risks" },
          { title: "AI finance tools, free to paid", description: "Integration with Tally, Zoho and similar" },
        ],
        // bonus: { title: "Investor data room with AI" },
        prices: [
          { format: "Self-paced", amount: "₹2,500" },
          { format: "Live", amount: "₹6,000" },
        ],
      },
    ],
  },
  {
    id: "hr",
    title: "AI for HR",
    liveEnrollment: true,
    description: "Hiring, talent management, retention and HR analytics",
    blurb: "Hiring, talent management, retention and HR analytics",
    k: -22,
    tiers: [
      {
        name: "Basic",
        details: "6 modules",
        modules: [
          { title: "How AI is changing HR", description: "The talent lifecycle: acquisition, management, retention" },
          { title: "Talent acquisition 1: sourcing", description: "Job descriptions, employer branding, finding candidates with Waalaxy, LinkedIn Sales Navigator" },
          { title: "Talent acquisition 2: selection", description: "CV screening, AI-assisted interviews and assessments, avoiding bias" },
          { title: "Talent management", description: "Onboarding, attendance and leave systems, HR helpdesk assistants, exits and offboarding" },
          { title: "Talent retention", description: "Performance management, engagement and sentiment, attrition early warning, learning paths" },
          { title: "HR analytics and prompting guide", description: "Plus privacy, fairness and labour law basics" },
        ],
        // bonus: { title: "Building your AI HR tech stack", description: "Tools free to paid and how they connect with HR software" },
        prices: [
          { format: "Self-paced", amount: "₹1,500" },
          { format: "Live", amount: "₹3,500" },
        ],
      },
    ],
  },
  {
    id: "seniors",
    title: "AI for Seniors",
    description: "Use AI as a virtual team to earn from your expertise",
    blurb: "Use AI as a virtual team to earn from your expertise",
    k: -34,
    tiers: [
      {
        name: "Basic",
        details: "6 modules",
        modules: [
          { title: "Retirement isn’t the end", description: "How AI builds a virtual team around you; real examples of seniors earning again" },
          { title: "Your strategist", description: "Finding your niche, packaging expertise, setting prices with AI" },
          { title: "Your marketer", description: "LinkedIn profile, posts and personal brand with AI" },
          { title: "Your business developer", description: "Finding clients, outreach, proposals, pitch decks" },
          { title: "Your assistant", description: "Email, scheduling, invoicing, research, client reports" },
          { title: "Your guardian", description: "Privacy, client confidentiality, spotting AI scams, checking AI’s work" },
        ],
        prices: [
          { format: "Self-paced", amount: "₹1,500" },
          { format: "Live", amount: "₹3,500" },
        ],
      },
    ],
  },
  {
    id: "one-person-enterprise",
    title: "AI for One-Person Enterprise",
    description: "Run your whole business with Claude and one Google Sheet",
    blurb: "Use AI to automate your business functions for growth",
    k: -14,
    tiers: [
      {
        name: "Basic",
        details: "6 modules",
        modules: [
          { title: "The one-person enterprise", description: "How solo consultants run with AI; map your work as routines" },
          { title: "Your company brain", description: "Your offer, client, voice and pricing in one Claude Project" },
          { title: "Your business sheet", description: "One Google Sheet for leads, pipeline, clients, invoices and content" },
          { title: "Connecting Claude to your tools", description: "Gmail, Calendar, Drive and Sheets: what Claude can and can’t do" },
          { title: "Your first scheduled routine", description: "A daily briefing that runs itself: inbox, meetings, follow-ups" },
          { title: "Guardrails and approvals", description: "What Claude may send; checking its work; client data and DPDP" },
        ],
        prices: [
          { format: "Self-paced", amount: "₹1,500" },
          { format: "Live", amount: "₹3,500" },
        ],
      },
      {
        name: "Advanced",
        details: "6 modules",
        modules: [
          { title: "Your marketing routine", description: "Weekly posts in your voice for LinkedIn, email and WhatsApp" },
          { title: "Your outreach routine", description: "Research leads, draft messages, schedule follow-ups" },
          { title: "Your sales routine", description: "Call prep, proposals from your company brain, pipeline updates" },
          { title: "Your delivery routine", description: "Meeting notes into action items, client updates and reports" },
          { title: "Your finance routine", description: "Invoices, reminders, expenses, GST records, weekly cash view" },
          { title: "Freelancers, support and weekly review", description: "Brief and pay contractors, sort client questions, review the week" },
        ],
        // bonus: { title: "If you sell a product", description: "The same system for founders: trials, subscriptions, feedback" },
        prices: [
          { format: "Self-paced", amount: "₹4,500" },
          { format: "Live", amount: "₹10,000" },
        ],
      },
      {
        name: "Guided cohort",
        details: "Weekly mentorship",
        modules: [
          { title: "Full guidance", description: "The whole programme is taught with full guidance" },
          { title: "Capstone project", description: "Run one full client cycle on your own system, from lead to invoice" },
          { title: "Weekly mentorship", description: "At least one session every week to fix and improve your system" },
        ],
        prices: [{ format: "Per learner", amount: "₹15,000" }],
      },
    ],
  },
  {
    id: "sustainability",
    title: "AI for Sustainability",
    description: "ESG data, GHG checks and disclosures that pass assurance",
    blurb: "AI across sustainability pillars, like GHG and Reporting",
    k: -28,
    tiers: [
      {
        name: "Basic",
        details: "6 modules",
        modules: [
          { title: "AI in ESG work", description: "Where AI helps ESG teams, and where it must not decide" },
          { title: "Collecting ESG data", description: "Supplier forms, invoices and meter data, cleaned with AI" },
          { title: "Checking GHG calculations", description: "Testing emission factors, units and arithmetic in an inventory" },
          { title: "Drafting disclosures", description: "BRSR and GRI drafts with every claim traced to evidence" },
          { title: "Climate and rule tracking", description: "New rules, peers and climate risk, with cited sources" },
          { title: "Greenwashing and assurance", description: "Spotting unsupported claims before an assurer does" },
        ],
        // bonus: { title: "AI agents", description: "Automating recurring data requests, reminders and reports" },
        prices: [
          { format: "Self-paced", amount: "₹800" },
          { format: "Live", amount: "₹2,000" },
        ],
      },
      {
        name: "Advanced",
        details: "6 modules",
        modules: [
          { title: "Value chain data", description: "Supplier ESG data for BRSR Core value chain disclosures" },
          { title: "Scope 3 at scale", description: "From spend-based estimates to supplier data, with gaps flagged" },
          { title: "Assurance-ready evidence", description: "An evidence register that an assessor or assurer can test" },
          { title: "CBAM and product footprints", description: "Embedded emissions data for goods exported to the EU" },
          { title: "India’s carbon market", description: "CCTS intensity targets, monitoring data and credit claims" },
          { title: "Climate risk and scenarios", description: "Physical and transition risk screening with cited sources" },
        ],
        // bonus: { title: "Double materiality", description: "Summarising stakeholder input and scoring impacts with AI" },
        prices: [
          { format: "Self-paced", amount: "₹2,500" },
          { format: "Live", amount: "₹6,000" },
        ],
      },
      {
        name: "Guided cohort",
        details: "Weekly mentorship",
        modules: [
          { title: "Full guidance", description: "The whole programme is taught with full guidance" },
          { title: "Capstone project", description: "Build an assurance-ready GHG inventory and BRSR draft" },
          { title: "Weekly mentorship", description: "At least one session every week to review your work" },
        ],
        prices: [{ format: "Per learner", amount: "₹30,000" }],
      },
    ],
  },
];

export default courses;
