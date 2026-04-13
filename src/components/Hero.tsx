import { motion, type Variants } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GithubIcon, LinkedinIcon } from './icons'

const roles = ['Full Stack Developer', 'Java & Python Engineer', 'React & TypeScript Dev', 'Cloud & LLM Builder']

function useTypewriter(words: string[], speed = 80, pause = 2000) {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex(i => i + 1), speed)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(i => i - 1), speed / 2)
    } else if (deleting && charIndex === 0) {
      setDeleting(false)
      setWordIndex(i => (i + 1) % words.length)
    }

    setDisplayed(current.slice(0, charIndex))
    return () => clearTimeout(timeout)
  }, [charIndex, deleting, wordIndex, words, speed, pause])

  return displayed
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

export default function Hero() {
  const role = useTypewriter(roles)

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 dark:opacity-20" />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.12),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.2),transparent)]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.12 }}
        className="relative z-10 text-center max-w-3xl"
      >
        {/* Tag */}
        <motion.div variants={item} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/5 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-mono text-accent dark:text-accent-light font-medium tracking-wide">
            Available for work
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.08]"
        >
          Pedro Costa
        </motion.h1>

        {/* Typewriter role */}
        <motion.div variants={item} className="mt-4 h-9 flex items-center justify-center">
          <span className="text-xl sm:text-2xl font-medium text-neutral-500 dark:text-neutral-400 font-mono">
            {role}
            <span className="inline-block w-0.5 h-5 bg-accent dark:bg-accent-light ml-0.5 animate-blink align-middle" />
          </span>
        </motion.div>

        {/* Bio line */}
        <motion.p
          variants={item}
          className="mt-6 text-base sm:text-lg text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed"
        >
          Building scalable, thoughtful software — from cloud infrastructure to beautiful interfaces.
        </motion.p>

        {/* CTA buttons */}
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-accent hover:bg-accent-dark text-white text-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-accent dark:hover:border-accent text-sm font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div variants={item} className="mt-8 flex items-center justify-center gap-5">
          <a
            href="https://github.com/pedrocbsantana"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors group"
          >
            <GithubIcon size={16} className="group-hover:scale-110 transition-transform" />
            <span>pedrocbsantana</span>
          </a>
          <span className="w-px h-4 bg-neutral-300 dark:bg-neutral-700" />
          <a
            href="https://linkedin.com/in/pedrocbsantana"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors group"
          >
            <LinkedinIcon size={16} className="group-hover:scale-110 transition-transform" />
            <span>pedrocbsantana</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-neutral-400 dark:text-neutral-600 hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  )
}
