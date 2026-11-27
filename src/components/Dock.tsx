import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { BriefcaseBusiness, FolderGit2, House, Mail, NotebookPen, UserRound } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { CommandPalette } from '@/components/CommandPalette'
import { TerminalModal } from '@/components/TerminalModal'
import { cn } from '@/lib/utils'

const items = [
  { to: '/', label: 'Home', icon: House },
  { to: '/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/writing', label: 'Writing', icon: NotebookPen },
  { to: '/experience', label: 'Experience', icon: BriefcaseBusiness },
  { to: '/about', label: 'About', icon: UserRound },
  { to: '/contact', label: 'Contact', icon: Mail },
]

export const dockButton =
  'group flex size-10 shrink-0 items-center justify-center rounded-2xl bg-white text-neutral-500 shadow-[inset_1px_1px_4px_rgba(0,0,0,0.1)] ring ring-neutral-200 transition-colors duration-200 hover:text-orange-500 hover:ring-orange-400 dark:bg-neutral-700 dark:text-neutral-300 dark:ring-neutral-700 dark:hover:text-indigo-400 dark:hover:ring-indigo-400'

function Tip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="group/tip relative flex h-10 shrink-0 items-center justify-center">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 rounded-lg bg-neutral-900 px-2 py-1 text-xs whitespace-nowrap text-white opacity-0 transition duration-150 group-hover/tip:translate-y-0 group-hover/tip:opacity-100 dark:bg-white dark:text-neutral-900"
      >
        {label}
      </span>
    </div>
  )
}

export function Dock() {
  const { pathname } = useLocation()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((p) => !p)
      } else if (e.key === '`' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault()
        setTerminalOpen((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <ScrollProgress />
      <CursorDot />
      <nav
        aria-label="Main navigation"
        className="fixed bottom-4 left-1/2 z-[999] flex h-14 w-max -translate-x-1/2 scale-[0.85] items-center gap-3 rounded-3xl bg-white p-2 text-neutral-900 shadow-sm ring ring-neutral-200 md:bottom-8 md:scale-100 dark:bg-neutral-800 dark:text-neutral-100 dark:ring-neutral-700"
      >
        <div className="flex items-center gap-3">
          {items.map(({ to, label, icon: Icon }) => {
            const active = to === '/' ? pathname === '/' : pathname.startsWith(to)
            return (
              <Tip key={to} label={label}>
                <Link
                  to={to}
                  aria-label={label}
                  aria-current={active ? 'page' : undefined}
                  className={cn(dockButton, active && 'text-neutral-900 dark:text-white')}
                >
                  <Icon className="size-[18px]" strokeWidth={1.75} />
                </Link>
              </Tip>
            )
          })}
        </div>
        <div className="h-full w-[1.5px] shrink-0 bg-linear-to-b from-transparent via-neutral-300 to-transparent dark:via-neutral-600" />
        <Tip label="Theme">
          <ThemeToggle className={cn(dockButton, 'size-10 rounded-2xl border-0')} />
        </Tip>
      </nav>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <TerminalModal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  )
}

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[9999] h-0.5">
      <div
        ref={bar}
        className="h-full origin-left scale-x-0 bg-black shadow-[0_0_8px_rgba(255,255,255,0.65)] dark:bg-white"
      />
    </div>
  )
}

/* The white dot that trails the pointer and inverts whatever is under it. */
function CursorDot() {
  const dot = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = -100,
      y = -100,
      cx = -100,
      cy = -100,
      size = 16,
      target = 16,
      raf = 0
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      const el = e.target as HTMLElement | null
      target = el?.closest('a,button,[role="button"],input,textarea,select,label') ? 40 : 16
    }
    const tick = () => {
      cx += (x - cx) * 0.18
      cy += (y - cy) * 0.18
      size += (target - size) * 0.2
      if (dot.current) {
        dot.current.style.width = dot.current.style.height = `${size}px`
        dot.current.style.transform = `translate3d(${cx - size / 2}px, ${cy - size / 2}px, 0)`
      }
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden rounded-full bg-white mix-blend-difference md:block"
    />
  )
}
