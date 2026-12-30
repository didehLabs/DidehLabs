import ThemeToggle from './ThemeToggle'

const Footer = () => {
  const year = new Date().getFullYear()

  const cols = [
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/#about' },
        { label: 'Services', href: '/#services' },
        { label: 'Our process', href: '/#how' },
      ],
    },
    {
      title: 'What we do',
      links: [
        { label: 'Digital Infrastructure', href: '/#services' },
        { label: 'Process Digitisation', href: '/#services' },
        { label: 'Workflow Automation', href: '/#services' },
        { label: 'Business Systems & AI', href: '/#services' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Problems we solve', href: '/#who' },
        { label: 'FAQ', href: '/#faq' },
        { label: 'Case Studies', href: '/case-studies/' },
        { label: 'Contact', href: '/#contact' },
        { label: 'Privacy Policy', href: '/privacy-policy/' },
        { label: 'Terms of Use', href: '/terms/' },
        { label: 'Cookie notice', href: '/privacy-policy/#cookies' },
      ],
    },
  ]

  const socials = [
    { label: 'X', href: 'https://x.com/didehlabs' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/didehlabs/' },
    { label: 'Instagram', href: 'https://www.instagram.com/didehlabs/' },
  ]

  return (
    <footer className="border-t border-white/10 bg-navy-deep text-white">
      <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-3.5 sm:gap-4">
              <div className="relative h-10 w-10 shrink-0">
                <img loading="lazy" decoding="async" src="/favicon/logo.png" alt="didehLabs" className="h-full w-full rounded-md object-contain" />
              </div>
              <span className="font-heading text-xl font-bold normal-case tracking-[0.14em] sm:text-2xl">
                dideh<span className="text-primary">Labs</span>
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/75">
              We help organisations modernise operations, digitise processes and build systems that support growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center border border-white/20 px-4 text-xs font-bold uppercase transition duration-200 hover:scale-105 hover:border-primary hover:bg-primary hover:text-navy-deep"
                  aria-label={social.label}
                >
                  {social.label}
                </a>
              ))}
            </div>
            <a href="mailto:hello@didehlabs.com.ng" className="mt-6 inline-block text-sm text-white/75 transition hover:text-primary">hello@didehlabs.com.ng</a>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7 lg:justify-end">
            {cols.map((column) => (
              <div key={column.title}>
                <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/50">{column.title}</h3>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-sm font-medium text-white/85 transition hover:text-primary">{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 pt-10 sm:flex-row sm:items-center">
          <p className="text-xs text-white/55">© {year} didehLabs. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-white/70">
            <a href="/privacy-policy/" className="hover:text-primary">Privacy</a>
            <a href="/terms/" className="hover:text-primary">Terms</a>
            <a href="/privacy-policy/#cookies" className="hover:text-primary">Cookies</a>
            <div className="flex items-center gap-2 border-l border-white/15 pl-6 text-white [&_button]:text-white [&_button:hover]:bg-white/10 [&_svg]:text-white">
              <span className="text-white/50">Display</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
