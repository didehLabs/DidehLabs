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
Implemented work included website structure, navigation and user-experience improvements; Sanity CMS content management and article publishing support; forms and event updates; and walkthroughs that supported independent routine content management. Operational tooling was explored as a possible next step, not represented as deployed. No traffic, conversion or revenue uplift is claimed without verified measurement.

### BC Kash — Reporting workflow analysis
Examined a recurring microfinance reporting workflow involving weekly records, quarter-based spreadsheets, aggregation and transfer of totals into reporting sheets. The work clarified the existing process and identified repetitive classification, aggregation and transfer steps as digitisation opportunities. A possible digital intake and backend automation approach was explored but not completed as a production integration. No deployment, time savings, error reduction or adoption outcome is claimed.`;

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
