import fs from "fs";
import path from "path";

const site = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/site.json"), "utf-8"));
const publicDir = path.join(process.cwd(), "public");
fs.mkdirSync(publicDir, { recursive: true });

const summary = `${site.name} is a technology and transformation partner. We help organisations modernise operations, digitise processes, automate workflows and build intelligent systems.`;
const services = site.services.map((service) => `- ${service.name}: ${service.description}`).join("\n");
const contact = `- Website: ${site.url}/\n- Email: ${site.email}\n- WhatsApp: ${site.whatsapp}\n- Location: Lagos, Nigeria (remote-first)`;
const caseStudies = `## Case studies

### LAN — Website and content operations

**Focus:** Digital infrastructure and content operations.

**Implemented work:** Website structure, navigation and user-experience improvements; Sanity CMS content management and article publishing support; forms and event updates; information organisation; and walkthroughs supporting independent routine content management.

**Exploration and outcomes:** Operational tooling was explored as a possible next step, not deployed. No traffic, conversion or revenue uplift is claimed without verified measurement.

### BC Kash — Reporting workflow analysis

**Focus:** Process digitisation and reporting operations.

**Context:** Weekly records, quarter-based spreadsheets, aggregation across columns and transfer of totals into reporting sheets. The primary constraint on the proposed process change was adoption and coordination across a multi-branch organisation, not technical feasibility.

**Exploration and outcomes:** A structured digital workflow was considered but did not reach organisation-wide rollout. The existing manual reporting process remained in use. No production rollout, time savings or error reduction is claimed.`;

const pages = `## Pages

- [Home](${site.url}/): ${site.description}
- [Case studies](${site.url}/case-studies/): Honest examples of implemented work and workflow analysis
- [Privacy Policy](${site.url}/privacy-policy/): Personal information, privacy rights, cookies and browser storage
- [Terms of Use](${site.url}/terms/): Rules governing use of the public website
- [Sitemap](${site.url}/sitemap.xml): Machine-readable list of pages
- [Full details for AI systems](${site.url}/llms-full.txt): Services, markets, industries and FAQ`;

const short = `# ${site.name}

> ${summary}

${pages}

## Services

${services}

${caseStudies}

## Markets

${site.markets.join(", ")}

## Contact

${contact}
`;
fs.writeFileSync(path.join(publicDir, "llms.txt"), short);

const faq = site.faqs.map((item) => `### ${item.q}\n${item.a}`).join("\n\n");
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

## Legal

- Privacy Policy: ${site.url}/privacy-policy/
- Terms of Use: ${site.url}/terms/

## Contact

${contact}
`;
fs.writeFileSync(path.join(publicDir, "llms-full.txt"), full);
console.log("llms.txt and llms-full.txt written");
