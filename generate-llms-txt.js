import fs from "fs";
import path from "path";

const site = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/site.json"), "utf-8"));
const publicDir = path.join(process.cwd(), "public");
fs.mkdirSync(publicDir, { recursive: true });

const summary = `${site.name} is a technology and transformation partner. We help organisations modernise operations, digitise processes, automate workflows and build intelligent systems.`;
const services = site.services.map((s) => `- ${s.name}: ${s.description}`).join("\n");
const contact = `- Website: ${site.url}/\n- Email: ${site.email}\n- WhatsApp: ${site.whatsapp}\n- Location: Lagos, Nigeria (remote-first)`;
const caseStudies = `## Case studies

### LAN — Website and content operations

**Focus:** Digital infrastructure and content operations.

**Context and challenge:** The organisation needed its website and content operations to be easier to navigate, maintain and update, including after the initial website work.

**Implemented work:** Website structure, navigation and user-experience improvements; Sanity CMS content management and article publishing support; forms and event updates; information organisation; and walkthroughs supporting independent routine content management.

**Lessons learned:** A website handover is incomplete if routine updates still depend entirely on the original developer. Content tools create value when the people responsible for publishing can use them. Operational tooling should follow a clear understanding of recurring needs and must not be presented as delivered merely because it was discussed.

**Exploration and outcomes:** Operational tooling was explored as a possible next step, not deployed. The work established a more manageable content-publishing workflow. No traffic, conversion or revenue uplift is claimed without verified measurement.

### BC Kash — Reporting workflow analysis

**Focus:** Process digitisation and reporting operations.

**Context and challenge:** The reporting workflow involved weekly records, quarter-based spreadsheets, aggregation across columns and the transfer of totals into reporting sheets. The technical opportunity was clear, but BC Kash operates across multiple branches in different states. Introducing a new reporting process therefore depended on coordination and adoption across a distributed organisation, not just building the software. That organisation-wide adoption was the main constraint, and the proposed workflow did not progress into a full rollout.

**Work examined:** The existing weekly reporting sequence and dependencies; the relationship between records, reporting periods, spreadsheet calculations and final entries; and repetitive classification, aggregation and transfer steps that could be candidates for process improvement.

**Lessons learned:** In a multi-branch organisation, a process change succeeds only when the people expected to use it can adopt it consistently across locations. Change management is part of the solution: branch-level engagement, clear ownership, practical training and leadership alignment need to be planned alongside the technology. A phased pilot can help validate the workflow, surface local differences and build confidence before a wider rollout. Technical feasibility is not the same as operational adoption. Be transparent when an initiative does not reach rollout, and do not claim benefits that users have not realised.

**Exploration and outcomes:** Digital intake, document handling, validation and automated calculations were considered. The proposed approach did not reach organisation-wide rollout because adoption and coordination across branches remained the main constraints; the existing manual reporting process remained in use. No production rollout, time savings or error reduction is claimed.`;

const short = `# ${site.name}

> ${summary}

## Pages

- [Home](${site.url}/): ${site.description}
- [Case studies](${site.url}/case-studies/): Honest examples of implemented work and workflow analysis
- [Sitemap](${site.url}/sitemap.xml): Machine-readable list of pages
- [Full details for AI systems](${site.url}/llms-full.txt): Services, markets, industries and FAQ

## Services

${services}

${caseStudies}

## Markets

${site.markets.join(", ")}

## Contact

${contact}
`;
fs.writeFileSync(path.join(publicDir, "llms.txt"), short);

const faq = site.faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");
const full = `# ${site.name}

> ${summary}

## What we do

We understand, diagnose, design, implement, enable and improve.

## Services

${services}

${caseStudies}

## Industries

${site.industries.join(", ")}

## Markets

${site.markets.join(", ")}. Based in Lagos, Nigeria; work is remote-first.

## Founder

${site.founder.name}, ${site.founder.jobTitle} (${site.founder.url})

## FAQ

${faq}

## Contact

${contact}
`;
fs.writeFileSync(path.join(publicDir, "llms-full.txt"), full);
console.log("llms.txt and llms-full.txt written");
