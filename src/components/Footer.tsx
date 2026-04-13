import { GithubIcon, LinkedinIcon } from './icons'

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-sm font-mono text-neutral-400 dark:text-neutral-600">
          © {new Date().getFullYear()} Pedro Costa
        </span>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/pedrocbsantana"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 dark:text-neutral-600 hover:text-neutral-900 dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href="https://linkedin.com/in/pedrocbsantana"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 dark:text-neutral-600 hover:text-neutral-900 dark:hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={16} />
          </a>
        </div>

        <span className="text-xs text-neutral-300 dark:text-neutral-700 font-mono">
          Built with React + TypeScript
        </span>
      </div>
    </footer>
  )
}
