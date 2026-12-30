import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

const groups = [
  { title: 'Manual processes', items: ['Document-heavy workflows', 'Repeated data entry', 'Time-consuming reporting'] },
  { title: 'Disconnected tools', items: ['Systems that do not communicate', 'Duplicate or inconsistent records', 'Manual handoffs between tools'] },
  { title: 'Scattered information', items: ['Information spread across multiple locations', 'Difficult-to-track approvals', 'No single source of truth'] },
  { title: 'Poor visibility', items: ['Limited view of operational performance', 'Delayed or unreliable reporting', 'Bottlenecks that are hard to identify'] },
]

const WhoWeHelp = () => {
  return (
    <section id="who" className="section-y border-b border-border bg-muted/40">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          subtitle="The problem"
          title="What is stopping your organisation from working better?"
          description="Most organisations do not start with a technical brief. They start with operational friction that slows people down and makes work harder to manage."
          centered
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {groups.map((g) => (
            <div key={g.title} className="border border-border bg-card p-8">
              <h3 className="font-heading text-base font-bold uppercase tracking-wider text-foreground">{g.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {g.items.map((i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default WhoWeHelp
