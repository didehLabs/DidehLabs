import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const FOUNDER_IMAGE =
  'https://res.cloudinary.com/yddlhx8a/image/upload/v1798672429/profile_pic.jpg'

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden border-b border-border bg-muted/40 py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--color-border) 1px, transparent 1px),
            linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">The person behind the work</p>
          <h2 className="font-heading text-3xl font-bold uppercase tracking-[0.04em] text-foreground sm:text-4xl md:text-[2.75rem]">
            Meet the founder
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            didehLabs is founder-led. I work directly with clients to understand the challenge, shape the solution and lead delivery from the first conversation through implementation.
          </p>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid overflow-hidden border border-border bg-background shadow-xl md:grid-cols-[minmax(260px,0.85fr)_1.4fr]"
        >
          <div className="relative min-h-[340px] bg-navy-deep sm:min-h-[420px]">
            <img
              src={FOUNDER_IMAGE}
              alt="Jedidiah Okon, founder of didehLabs"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>

          <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Founder & Full-Stack Developer</p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-foreground sm:text-3xl">Jedidiah Okon</h3>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                I build digital products and practical business systems, bringing together frontend experiences, backend engineering and AI where they solve a real problem. Over the past three years, my work has spanned healthcare, fintech and education, with a consistent focus on turning complex needs into useful, dependable technology.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                I keep didehLabs deliberately flexible. Each engagement starts with the actual scope; when a project needs specialist skills or additional delivery capacity, I bring in collaborators and assemble a project-specific team. That means the people involved are matched to the work, rather than presenting a permanent team roster that does not reflect how we currently operate.
              </p>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-6 border-t border-border pt-6">
              <div>
                <strong className="block font-heading text-3xl font-bold text-foreground">3 years</strong>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Building software</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://jedidiahokon.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-corporate inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wide"
                >
                  View portfolio <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="mailto:hello@didehlabs.com.ng"
                  className="inline-flex items-center justify-center border border-border px-5 py-3 text-xs font-bold uppercase tracking-wide text-foreground transition hover:border-primary"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}

export default About
