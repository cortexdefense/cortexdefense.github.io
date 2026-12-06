// All copy and contact details live here, so the page template stays untouched
// when something changes. Items marked TODO are placeholders.

export const site = {
  name: "CortexDefense",
  legalName: "Cortex Defense S.R.L.",
  owner: "Cristian",
  email: "contact@cortexdefense.ro",
  location: "Based in Cluj-Napoca, Romania, working with clients worldwide",
  // The same line, split for the narrow scope.yml card in the hero (one comment line each).
  locationShort: ["based in cluj-napoca, romania", "working with clients worldwide"],
  // Company data from the ANAF public registry (not VAT-registered, hence no RO prefix on the CUI).
  cui: "44392739",
  regCom: "J2021002687125",
  address: "Str. Observatorului nr. 13, Cluj-Napoca, jud. Cluj, 400500",

  // Cloudflare Web Analytics site token (public: it ends up in the page HTML).
  // Cookieless, so no consent banner is needed. Leave empty to turn analytics off.
  cloudflareAnalyticsToken: "ec73827c49bd49bcb5a0692467da9a42",

  tagline: ["Break", "Fix", "Repeat"],

  hero: {
    title: "Practical security for teams that build software.",
    lede:
      "CortexDefense helps engineering teams build and ship more secure software, through hands-on security training, penetration testing and integrations around security tooling.",
  },

  // Order matters: the first card is the one the business leads with.
  services: [
    {
      title: "Training",
      body:
        "Hands-on security classes for developers and DevOps teams. Remote or on-site, in English or Romanian.",
      tags: ["Web & API security", "Android app security", "Intro to pentesting"],
    },
    {
      title: "Penetration testing",
      body:
        "Manual-first assessments of the things you ship, with findings you can reproduce and fix.",
      tags: ["Web apps", "APIs", "Android", "iOS", "IoT devices"],
    },
    {
      title: "Integrations",
      body:
        "Custom integrations, mostly connecting security tools to the rest of your stack. Other integration work is welcome too.",
      tags: ["Security tooling", "Automation", "Custom builds"],
    },
  ],

  // Shown in the scope.yml card in the hero.
  trainingTopics: ["security for developers", "security for devops"],

  industries: ["Finance & fintech", "IoT", "E-commerce", "Tech companies"],

  // A proposed outline of a training; adjust to how you actually work.
  trainingSteps: [
    { title: "Intro call", body: "A short call about your team, its stack and what it should take away." },
    { title: "Tailoring", body: "Content and examples adapted to the technologies your team uses." },
    { title: "Session", body: "A hands-on session, remote or on-site, in English or Romanian." },
    { title: "Follow-up", body: "Materials to keep and answers to the questions that come up later." },
  ],

  // A proposed outline of an engagement; adjust to how you actually work.
  steps: [
    { title: "Scoping", body: "A call to agree on targets, rules of engagement and timing." },
    { title: "Testing", body: "Hands-on testing against the agreed scope, backed by tooling." },
    { title: "Report", body: "Each finding with severity, reproduction steps and a fix." },
    { title: "Follow-up", body: "A walkthrough of the results and a retest when you need one." },
  ],

  certs: [
    { name: "OSCP", detail: "Offensive Security Certified Professional" },
    { name: "AZ-100", detail: "Microsoft Azure Infrastructure and Deployment" },
  ],
  pentests: "100+",
};
