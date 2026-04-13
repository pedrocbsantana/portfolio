import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Calendar, Tag } from 'lucide-react'
import { GithubIcon } from './icons'

const projects = [
  {
    title: 'SPA Booking Platform',
    description:
      'A full-featured booking system for a spa and wellness center. Includes service scheduling, customer management, staff availability, and automated reminders — built to streamline the client experience end-to-end.',
    tags: ['Full Stack', 'Booking System', 'React', 'JavaScript', 'PostgreSQL', 'APIs' ],
    year: '2026',
    status: 'Completed',
    github: null,
    live: 'https://www.olenciaserra.com.br/',
    featured: true,
  },
]

const comingSoon = [
  'More projects coming soon...',
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className={`relative group rounded-2xl border overflow-hidden transition-all duration-300 ${
        project.featured
          ? 'border-accent/30 bg-gradient-to-br from-accent/5 to-transparent dark:from-accent/10 dark:to-transparent hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10'
          : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5'
      }`}
    >
      {project.featured && (
        <div className="absolute top-4 right-4">
          <span className="px-2 py-0.5 text-xs font-mono font-medium bg-accent/15 text-accent dark:text-accent-light rounded-md border border-accent/25">
            Featured
          </span>
        </div>
      )}

      <div className="p-8">
        {/* Meta */}
        <div className="flex items-center gap-4 mb-5">
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 dark:text-neutral-500">
            <Calendar size={12} />
            <span>{project.year}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 dark:text-neutral-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>{project.status}</span>
          </div>
        </div>

        {/* Title & description */}
        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-accent dark:group-hover:text-accent-light transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
            >
              <Tag size={10} />
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-accent dark:hover:border-accent hover:text-accent dark:hover:text-accent-light transition-all"
            >
              <GithubIcon size={14} />
              Code
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-accent hover:bg-accent-dark text-white transition-all"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-28 px-6">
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
            03 / Projects
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Things I've built
          </h2>
          <p className="mt-4 text-base text-neutral-500 dark:text-neutral-400 max-w-xl leading-relaxed">
            A selection of projects that reflect how I think about software — clean, purposeful, and well-crafted.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="grid gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        {/* Coming soon placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 p-8 rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-700 flex items-center justify-center"
        >
          <p className="text-sm font-mono text-neutral-400 dark:text-neutral-600">
            {comingSoon[0]}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
