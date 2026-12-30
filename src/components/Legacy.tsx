import { motion } from 'framer-motion'

const principles = [
  {
    title: 'Engineering foundation',
    detail: 'We bring hands-on software engineering experience to the systems and tools organisations rely on.',
  },
  {
    title: 'Operational perspective',
    detail: 'We look beyond the interface to understand the people, processes and information behind the work.',
  },
  {
    title: 'Research-led delivery',
    detail: 'We test assumptions, prototype where useful and choose solutions that fit the real constraints.',
  },
]

const Legacy = () => {
  return (
    <section id="history" className="bg-secondary/80 border-b border-border">
      <div className="mx-auto max-w-[1600px] px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">Our perspective</p>
            <h2 className="font-heading text-3xl font-bold uppercase tracking-[0.04em] text-foreground md:text-4xl">
              From building products to improving how organisations work
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              didehLabs grew from practical software engineering work. That experience made one thing clear: technology creates value when it fits the process and the people using it.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We now bring engineering, research and process thinking together to help organisations make that change.
            </p>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">What shapes our work</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {principles.map((principle, i) => (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="border-l-2 border-primary pl-4"
                >
                  <h3 className="font-heading text-lg font-bold text-foreground">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{principle.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Legacy
