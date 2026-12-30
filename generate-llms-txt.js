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

**Context and challenge:** Weekly records had to be assigned to the correct reporting period, figures aggregated across spreadsheet columns, and totals transferred into the appropriate quarter-based report. Automating individual steps without preserving and validating those rules could produce incorrect reports.

**Work examined:** The existing weekly reporting sequence and dependencies; the relationship between records, reporting periods, spreadsheet calculations and final entries; and repetitive classification, aggregation and transfer steps that could be candidates for process improvement.

**Lessons learned:** Understand reporting rules and exceptions before automating. Data quality, reporting-period rules and source-document completeness are prerequisites for dependable automated reporting. A proposed integration is not an operational solution: it must be built, tested against real reporting cycles, accepted by users and monitored. When implementation is not completed, state that plainly and do not imply benefits that have not been realised.

**Exploration and outcomes:** Digital intake, document handling, validation and automated calculations were considered. A proposed Apps Script-to-backend integration was not completed, so the manual workflow remained in place. No production deployment, time savings, error reduction or adoption outcome is claimed.`;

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
