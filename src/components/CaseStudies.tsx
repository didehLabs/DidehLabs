import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Compass, Lightbulb } from 'lucide-react'
import SEO from './SEO'

const studies = [
  {
    name: 'LAN',
    logo: 'https://res.cloudinary.com/yddlhx8a/image/upload/v1798671730/lanlogo.png',
    category: 'Digital infrastructure · Content operations',
    title: 'Improving a digital presence and the work behind keeping it current',
    summary: 'A practical engagement spanning website experience, content management and the routines that keep organisational information useful.',
    context: 'The organisation needed its website and content operations to be easier to navigate, maintain and update.',
    delivered: [
      'Website structure, navigation and user-experience improvements.',
      'Sanity CMS content management and article publishing support.',
      'Forms, event updates and improvements to how information is organised.',
      'Walkthroughs to help the team manage routine content updates independently.',
    ],
    explored: 'Operational tools were also explored as a possible next step. Exploration is not presented as a deployed system.',
    challenge: 'The work was not only about changing pages. The website also needed a maintainable way for the team to keep articles, events and other information current after the initial improvements.',
    lessons: [
      'A website handover is incomplete if routine content updates still depend entirely on the original developer.',
      'Content management tools create value when the people responsible for publishing understand how to use them.',
      'Operational tooling should follow a clear understanding of recurring needs; it should not be presented as delivered simply because it was discussed.',
    ],
    outcome: 'The work established a more manageable content-publishing workflow and supported the team in handling routine updates. No traffic, conversion or revenue uplift is claimed because no verified measurement has been supplied.',
    status: 'Implemented work',

  },
  {
    name: 'BC Kash',
    logo: 'https://res.cloudinary.com/yddlhx8a/image/upload/v1798671735/bc_kash_logo.png',
    category: 'Process digitisation · Reporting operations',
    title: 'Making a complex reporting workflow easier to understand and improve',
    summary: 'An examination of a recurring microfinance reporting process involving operational records, quarter-based spreadsheets and repeated manual collation.',
    context: 'Weekly reporting relied on records being classified into quarter-specific sheets. Reporting weeks determined the relevant quarter, figures were aggregated across columns, and totals were transferred into the corresponding reporting sheet.',
    delivered: [
      'Examined the existing weekly reporting sequence and its dependencies.',
      'Clarified how records, reporting periods, spreadsheet calculations and final entries related to one another.',
      'Identified repetitive classification, aggregation and transfer steps as candidates for process improvement.',
    ],
    challenge: 'The reporting workflow involved weekly records, quarter-based spreadsheets, aggregation across columns and the transfer of totals into reporting sheets. The technical opportunity was clear, but BC Kash operates across multiple branches in different states. Introducing a new reporting process therefore depended on coordination and adoption across a distributed organisation, not just building the software. That organisation-wide adoption was the main constraint, and the proposed workflow did not progress into a full rollout.',
    explored: 'A more structured digital workflow was considered, including digital intake, document handling, validation and automated calculations. The proposed approach did not reach organisation-wide rollout because adoption and coordination across branches remained the main constraints. It is not presented as a live automation.',
    lessons: [
      'In a multi-branch organisation, a process change succeeds only when the people expected to use it can adopt it consistently across locations.',
      'Change management is part of the solution: branch-level engagement, clear ownership, practical training and leadership alignment need to be planned alongside the technology.',
      'A phased pilot can help validate the workflow, surface local differences and build confidence before a wider rollout.',
      'Technical feasibility is not the same as operational adoption. Be transparent when an initiative does not reach rollout, and do not claim benefits that users have not realised.',
    ],
    outcome: 'The workflow and its digitisation opportunities were clarified, but the proposed change was not adopted across the organisation and the existing manual reporting process remained in use. No production rollout, time savings or error reduction is claimed.',
    status: 'Workflow analysis',

  },
]

const CaseStudies = () => (
  <>
    <SEO
      title="Case Studies | didehLabs — Technology and Operational Transformation"
      description="Explore honest didehLabs case studies across digital infrastructure, content operations, process digitisation and reporting workflows."
      canonical="https://www.didehlabs.com.ng/case-studies/"
    />
    <main id="main" className="bg-background">
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <p className="eyebrow mb-5">Selected work</p>
          <h1 className="max-w-4xl font-heading text-4xl font-bold uppercase tracking-[0.03em] text-foreground sm:text-5xl lg:text-6xl">
            Case studies in making work better
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Real engagements, clearly described. These case studies separate implemented work from exploration and proposed improvements. We publish outcomes only where they can be supported.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            <span className="border border-border bg-background px-4 py-2">Digital infrastructure</span>
            <span className="border border-border bg-background px-4 py-2">Process improvement</span>
            <span className="border border-border bg-background px-4 py-2">Operational systems</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24" aria-label="Case studies">
        <div className="space-y-10">
          {studies.map((study, index) => (

              <motion.article
                key={study.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="border border-border bg-card"
              >
                <div className="grid lg:grid-cols-[0.85fr_1.5fr]">
                  <div className="border-b border-border bg-muted/50 p-7 sm:p-9 lg:border-b-0 lg:border-r lg:p-10">
                    <div className="flex items-center justify-between gap-4">
                      <span className="sr-only">{study.name}</span>
                      <span className="border border-border bg-background px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">{study.status}</span>
                    </div>
                    <img src={study.logo} alt={`${study.name} logo`} loading="lazy" decoding="async" className="mt-10 h-14 max-w-[190px] object-contain object-left" />
                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{study.category}</p>
                    <h2 className="mt-4 font-heading text-2xl font-bold uppercase leading-tight tracking-[0.02em] text-foreground sm:text-3xl">{study.title}</h2>
                    <p className="mt-5 leading-relaxed text-muted-foreground">{study.summary}</p>
                  </div>
                  <div className="space-y-8 p-7 sm:p-9 lg:p-10">
                    <div>
                      <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-foreground"><Compass className="h-4 w-4 text-primary" /> The context</h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">{study.context}</p>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-foreground">The challenge</h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">{study.challenge}</p>
                    </div>
                    <div>
                      <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-foreground"><CheckCircle2 className="h-4 w-4 text-primary" /> Work completed</h3>
                      <ul className="mt-3 space-y-2.5">
                        {study.delivered.map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{item}</li>)}
                      </ul>
                    </div>
                    <div className="border-l-2 border-primary pl-4">
                      <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-foreground">Exploration and boundaries</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{study.explored}</p>
                    </div>
                    <div className="border-t border-border pt-6">
                      <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-foreground"><Lightbulb className="h-4 w-4 text-primary" /> Lessons learned</h3>
                      <ul className="mt-3 space-y-2.5">
                        {study.lessons.map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{item}</li>)}
                      </ul>
                    </div>
                    <div className="border-t border-border pt-6">
                      <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-foreground">What we can say about the outcome</h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">{study.outcome}</p>
                    </div>
                  </div>
                </div>
              </motion.article>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-border pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow">Have a process to improve?</p>
            <h2 className="mt-3 font-heading text-2xl font-bold uppercase text-foreground">Start with the challenge.</h2>
          </div>
          <a href="/#contact" className="btn-corporate gap-3">Discuss a project <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>
    </main>
  </>
)

export default CaseStudies
