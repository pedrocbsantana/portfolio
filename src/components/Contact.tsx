import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, ArrowUpRight } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'

const links = [
  {
    icon: GithubIcon,
    label: 'GitHub',
    handle: '@pedrocbsantana',
    href: 'https://github.com/pedrocbsantana',
    description: 'Source code & open-source',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    handle: '@pedrocbsantana',
    href: 'https://linkedin.com/in/pedrocbsantana',
    description: 'Professional network',
  },
  {
    icon: Mail,
    label: 'Email',
    handle: 'Available on request',
    href: '#contact',
    description: 'Direct line',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-28 px-6 bg-neutral-50 dark:bg-neutral-950/50">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-16"
        >
          <span className="text-xs font-mono font-medium text-accent dark:text-accent-light tracking-widest uppercase">
            04 / Contact
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Let's talk
          </h2>
          <p className="mt-4 text-base text-neutral-500 dark:text-neutral-400 max-w-xl leading-relaxed">
            Whether you have a project in mind, a question, or just want to connect — I'm always open to a good conversation.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-3 gap-4">
          {links.map((link, i) => {
            const Icon = link.icon
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                className="group p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-accent/40 dark:hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Icon size={20} className="text-accent dark:text-accent-light" />
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-neutral-300 dark:text-neutral-700 group-hover:text-accent dark:group-hover:text-accent-light transition-colors"
                  />
                </div>
                <p className="text-sm font-semibold text-neutral-900 dark:text-white mb-0.5">{link.label}</p>
                <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-2">{link.handle}</p>
                <p className="text-xs text-neutral-400 dark:text-neutral-600">{link.description}</p>
              </motion.a>
            )
          })}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mt-10 p-8 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 dark:from-accent/15 dark:to-accent/5 border border-accent/20"
        >
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
            Open to new opportunities
          </h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-5">
            Currently available for full-time roles, freelance projects, or interesting collaborations.
          </p>
          <a
            href="https://linkedin.com/in/pedrocbsantana"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-dark text-white text-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-accent/25"
          >
            <LinkedinIcon size={15} />
            Connect on LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  )
}
