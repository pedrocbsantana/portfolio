import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const categories = [
  {
    label: 'Backend',
    skills: ['Java', 'Python', 'Spring Boot', 'FastAPI', 'REST APIs'],
  },
  {
    label: 'Frontend',
    skills: ['React', 'TypeScript', 'HTML & CSS', 'Tailwind CSS'],
  },
  {
    label: 'Data & Cloud',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'AWS', 'Docker'],
  },
  {
    label: 'AI / LLM',
    skills: ['LLM Integration', 'Prompt Engineering', 'RAG Pipelines', 'LangChain'],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-28 px-6 bg-neutral-50 dark:bg-neutral-950/50">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-16"
        >
          <span className="text-xs font-mono font-medium text-accent dark:text-accent-light tracking-widest uppercase">
            02 / Skills
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            What I work with
          </h2>
          <p className="mt-4 text-base text-neutral-500 dark:text-neutral-400 max-w-xl leading-relaxed">
            A practical overview of my technical toolkit — built over real projects and continuous learning.
          </p>
        </motion.div>

        {/* Categories */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: ci * 0.08, ease: 'easeOut' }}
            >
              <h3 className="text-xs font-mono font-semibold text-accent dark:text-accent-light uppercase tracking-widest mb-4">
                {cat.label}
              </h3>
              <ul className="flex flex-col gap-2">
                {cat.skills.map((skill, si) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: ci * 0.08 + si * 0.05 }}
                    className="text-sm font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
