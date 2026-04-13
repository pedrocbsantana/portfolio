import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Cloud, Brain, Layers } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Backend Engineering',
    description: 'Solid foundation in Java and Python, building robust, maintainable server-side systems.',
  },
  {
    icon: Layers,
    title: 'Frontend Craft',
    description: 'Crafting clean UIs with React and TypeScript — performance-focused and accessibility-aware.',
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description: 'Deploying and scaling applications on AWS with a focus on reliability and cost efficiency.',
  },
  {
    icon: Brain,
    title: 'LLM Integration',
    description: 'Building intelligent features by integrating large language models into production workflows.',
  },
]

function Card({ icon: Icon, title, description, delay }: typeof highlights[0] & { delay: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className="group p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-accent/40 dark:hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
        <Icon size={20} className="text-accent dark:text-accent-light" />
      </div>
      <h3 className="text-base font-semibold text-neutral-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{description}</p>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 px-6">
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
            01 / About
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Who I am
          </h2>
          <p className="mt-4 text-base text-neutral-500 dark:text-neutral-400 max-w-2xl leading-relaxed">
            I'm Pedro Costa, a Full Stack Developer passionate about building software that makes a real difference.
            I enjoy working across the entire stack — from designing clean APIs to crafting polished user interfaces —
            and I'm especially excited about leveraging AI and cloud services to solve complex problems.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((h, i) => (
            <Card key={h.title} {...h} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
