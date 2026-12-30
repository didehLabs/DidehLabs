import { Globe, FileText, Workflow, LayoutDashboard, Cpu, FlaskConical } from 'lucide-react'
import site from '../data/site.json'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

const icons = [Globe, FileText, Workflow, LayoutDashboard, Cpu, FlaskConical]
const pillars = site.services.map((s, i) => ({ icon: icons[i], title: s.name, body: s.description }))

const Services = () => {
  return (
    <section id="services" className="section-y border-b border-border bg-background">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          subtitle="Capabilities"
          title="What we help you build and improve"
          description="We start with the operational problem, then choose the right technology for it."
          centered
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } },
          }}
          className="mt-16 grid gap-px bg-border md:grid-cols-2"
        >
          {pillars.map((p) => {
            const Icon = p.icon
            return (
              <motion.article
                key={p.title}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="group bg-background p-8 lg:p-10 cursor-default"
              >
                <Icon className="h-10 w-10 text-primary transition duration-300 group-hover:scale-110" strokeWidth={1.25} />
                <h3 className="mt-6 font-heading text-xl font-bold uppercase tracking-[0.06em] text-foreground">
                  {p.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{p.body}</p>
                <button
                  type="button"
                  className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-primary transition hover:text-accent cursor-pointer"
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Talk to us
                </button>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
