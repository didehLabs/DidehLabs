import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const BrandStory = () => {
  return (
    <section id="brand" className="relative overflow-hidden border-b border-border bg-background">
      <div className="pointer-events-none absolute inset-0 opacity-[0.45]" style={{
        backgroundImage: `
          linear-gradient(to right, var(--color-border) 1px, transparent 1px),
          linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)
        `,
        backgroundSize: '56px 56px',
      }} />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-[440px] w-[440px] -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6 md:py-32 lg:px-10"
      >
        <p className="eyebrow mb-4">Our Philosophy</p>
        <h2 className="max-w-3xl font-heading text-3xl font-bold normal-case tracking-[0.02em] text-foreground sm:text-4xl md:text-5xl">
          We are didehLabs
        </h2>

        <p className="mt-7 max-w-4xl text-xl leading-relaxed text-foreground sm:text-2xl">
          We believe technology should make organisations more capable, not simply give them more tools to manage.
        </p>
        <div className="mt-6 grid gap-6 border-t border-border pt-7 md:grid-cols-2 md:gap-12">
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            We begin by understanding how your organisation operates, what your people need and where better systems can make a measurable difference. Whether the opportunity is modernising digital infrastructure, improving business processes, connecting workflows or applying AI, we focus on the challenges that matter to your organisation.
          </p>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Every engagement is guided by clear objectives, a considered plan and disciplined implementation. We bring strategy and engineering together to deliver dependable technology that fits the way your organisation works, earns the confidence of its users and creates a foundation for continued progress.
          </p>
        </div>

        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault()
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="mt-10 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-accent transition hover:text-primary"
        >
          Talk to us <ArrowUpRight className="h-4 w-4" />
        </a>
      </motion.div>
    </section>
  )
}

export default BrandStory
