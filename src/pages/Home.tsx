import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Briefcase,
  Calendar,
  ChevronDown,
  Compass,
  Cpu,
  FolderGit2,
  LayoutGrid,
  List,
  UserRound,
  Wrench,
} from 'lucide-react'
import { Meta } from '@/components/Meta'
import { SocialGlyph, ScribbleArrow, VerifiedBadge } from '@/components/SocialIcons'
import { profile, simpleIcon } from '@/data/profile'
import { experience, projects, site } from '@/data/site'
import { articles } from '@/data/articles'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'

const sectionTitle = 'mt-7 font-serif font-semibold italic text-3xl sm:text-4xl flex items-center gap-2'
const outlineButton =
  'inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-2.5 text-sm font-medium whitespace-nowrap transition-all hover:bg-muted active:translate-y-px dark:border-input dark:bg-input/30 dark:hover:bg-input/50'

function SectionTitle({ icon, children, className }: { icon?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <h2 className={cn(sectionTitle, className)}>
      {icon && <span className="text-neutral-400 [&>svg]:size-6">{icon}</span>}
      {children}
    </h2>
  )
}

export default function Home() {
  return (
    <>
      <Meta
        title={`${profile.displayName} — ${profile.primaryRole}`}
        description={`${site.headline} ${site.title}. Based in ${site.location}.`}
      />
      <section className="mx-auto mt-5 w-full max-w-3xl px-4 md:px-6 lg:px-0">
        <Hero />
        <TechStack />
        <ProjectsSection />
        <ExperienceSection />
        <GithubActivity />
        <WritingSection />
        <Tools />
        {profile.linkGroups.map((g) => (
          <LinkGroup key={g.title} {...g} />
        ))}
        <div className="h-16" />
      </section>
    </>
  )
}

/* ─────────────────────────── Hero ─────────────────────────── */

function useImage() {
  const [ok, setOk] = useState(true)
  return { ok, onError: () => setOk(false) }
}

function Avatar() {
  const { ok, onError } = useImage()
  return (
    <div className="relative size-full overflow-hidden rounded-full bg-neutral-100 shadow-xl ring-4 ring-white sm:ring-5 dark:bg-neutral-900 dark:ring-black">
      {ok ? (
        <img src={profile.avatar} alt={profile.displayName} onError={onError} className="size-full rounded-full object-cover" />
      ) : (
        <span className="flex size-full items-center justify-center font-serif text-4xl italic text-neutral-500">
          {profile.initials}
        </span>
      )}
    </div>
  )
}

function StatusBadge() {
  return (
    <div className="relative flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 ring ring-neutral-400 dark:bg-neutral-900 dark:ring-neutral-700">
      <span className="relative inline-flex">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      <p className="font-semibold">{profile.status}</p>
    </div>
  )
}

function RotatingRole() {
  const roles = profile.rotatingRoles
  const [i, setI] = useState(0)
  useEffect(() => {
    if (roles.length < 2) return
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600)
    return () => clearInterval(t)
  }, [roles.length])
  return (
    <span className="relative mt-3 inline-grid h-[1.5em] min-w-[11ch] text-left align-bottom font-medium text-neutral-900 md:mt-0 md:h-auto dark:text-neutral-100">
      <span key={i} className="role-in col-start-1 row-start-1 whitespace-nowrap">
        {roles[i]}
      </span>
    </span>
  )
}

function Hero() {
  const banner = useImage()
  return (
    <section className="mx-auto w-full max-w-3xl">
      <div className="relative">
        <div className="relative z-0 mx-auto my-5 h-42 w-full overflow-hidden rounded-2xl shadow-xl sm:h-72 md:h-80">
          {banner.ok ? (
            <img src={profile.banner} alt="" onError={banner.onError} className="absolute inset-0 size-full object-cover" />
          ) : (
            <div className="absolute inset-0 bg-neutral-950">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.35),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(249,115,22,0.3),transparent_55%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:32px_32px]" />
              <p className="absolute right-6 bottom-4 font-serif text-4xl text-white/15 italic sm:text-7xl">
                {profile.displayName}
              </p>
            </div>
          )}
        </div>

        {/* Mobile: centred avatar + badge */}
        <div className="relative z-20 -mt-18 flex flex-col items-center md:hidden">
          <div className="size-32 shrink-0 sm:size-35">
            <Avatar />
          </div>
          <div className="mx-auto mt-5 w-fit">
            <StatusBadge />
          </div>
        </div>

        {/* Desktop: HIRE ME scribble */}
        <div className="absolute -bottom-5 -left-30 z-30 hidden -rotate-12 flex-col items-center lg:flex">
          <a
            href={`mailto:${site.email}`}
            className="hire-me-shake font-hand text-2xl text-muted-foreground hover:text-accent-foreground"
          >
            HIRE ME
          </a>
          <ScribbleArrow className="text-muted-foreground" />
        </div>

        {/* Desktop: overlapping avatar */}
        <div className="absolute -bottom-15 left-10 z-10 hidden size-35 md:block">
          <Avatar />
        </div>

        {/* Desktop: badge under banner, right aligned */}
        <div className="absolute right-0 hidden md:flex">
          <StatusBadge />
        </div>
      </div>

      <div className="mt-5 md:mt-20">
        <div className="flex items-center justify-center gap-3 md:justify-start">
          <h1 className="font-serif text-3xl font-bold italic">{profile.displayName}</h1>
          <VerifiedBadge />
        </div>
        <p className="my-2 text-center text-sm text-neutral-500 md:text-left md:text-xl">
          I&apos;m a
          <span className="relative mx-2 border border-blue-600 px-1 py-0.5 text-foreground">
            <span className="absolute -top-0.5 -left-0.5 size-1 bg-blue-500" />
            <span className="absolute -top-0.5 -right-0.5 size-1 bg-blue-500" />
            <span className="absolute -bottom-0.5 -left-0.5 size-1 bg-blue-500" />
            <span className="absolute -right-0.5 -bottom-0.5 size-1 bg-blue-500" />
            {profile.primaryRole}
          </span>
          &amp; <RotatingRole />
        </p>
        <p className="my-2 text-center text-sm md:text-left md:text-base">{profile.tagline}</p>
        <div className="mx-auto my-3 flex w-fit items-center justify-center gap-2 md:mx-0 md:justify-start">
          {profile.socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target={s.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="flex size-8 items-center justify-center text-neutral-500 transition-colors hover:text-foreground"
            >
              <SocialGlyph icon={s.icon} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Tech Stack ─────────────────────────── */

function BrandIcon({ slug, name, invertInDark, className }: { slug: string; name: string; invertInDark?: boolean; className?: string }) {
  const [ok, setOk] = useState(true)
  if (!ok)
    return (
      <span className={cn('flex items-center justify-center rounded-full bg-neutral-200 text-[10px] font-semibold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300', className)}>
        {name.slice(0, 2)}
      </span>
    )
  return (
    <img
      src={simpleIcon(slug)}
      alt=""
      loading="lazy"
      onError={() => setOk(false)}
      className={cn(className, invertInDark && 'dark:invert')}
    />
  )
}

function TechStack() {
  const list = [...profile.techStack, ...profile.techStack]
  return (
    <section className="mx-auto w-full max-w-3xl">
      <SectionTitle icon={<Cpu />}>Tech Stack</SectionTitle>
      <div className="marquee-pause group relative w-full overflow-hidden py-8">
        <div className="animate-marquee flex w-max items-center gap-3">
          {list.map((t, i) => (
            <div
              key={i}
              aria-hidden={i >= profile.techStack.length}
              className="flex h-10 w-fit shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-neutral-100 px-4 text-sm font-medium whitespace-nowrap text-neutral-500 transition-transform duration-200 hover:scale-105 dark:border-neutral-200/10 dark:bg-neutral-900"
            >
              <BrandIcon slug={t.slug} name={t.name} invertInDark={t.invertInDark} className="size-5 shrink-0" />
              <span>{t.name}</span>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-linear-to-r from-background to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-linear-to-l from-background to-transparent sm:w-24" />
      </div>
    </section>
  )
}

/* ─────────────────────────── Projects ─────────────────────────── */

const stackSlug: Record<string, { slug: string; invertInDark?: boolean }> = {
  React: { slug: 'react' },
  'React.js': { slug: 'react' },
  'Node.js': { slug: 'nodedotjs' },
  Express: { slug: 'express', invertInDark: true },
  MongoDB: { slug: 'mongodb' },
  JWT: { slug: 'jsonwebtokens', invertInDark: true },
  'Tailwind CSS': { slug: 'tailwindcss' },
  TypeScript: { slug: 'typescript' },
}

function statusOf(p: Project) {
  const s = p.status.toLowerCase()
  if (s.includes('deployed') || s.includes('active')) return { label: 'Live', tone: 'green' as const }
  if (s.includes('concept')) return { label: 'Concept', tone: 'amber' as const }
  return { label: 'Built', tone: 'green' as const }
}

function ProjectCover({ p }: { p: Project }) {
  const src = `/images/projects/${p.slug}.webp`
  const { ok, onError } = useImage()
  if (ok)
    return (
      <img
        src={src}
        alt={`${p.title} project preview`}
        onError={onError}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    )
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-neutral-100 p-5 transition-transform duration-500 group-hover:scale-[1.03] dark:bg-neutral-900">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.08)_1px,transparent_1px)] bg-[size:14px_14px] dark:bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)]" />
      <span className="relative font-mono text-[11px] tracking-widest text-neutral-500 uppercase">
        {p.category} · {p.year}
      </span>
      <span className="relative font-serif text-4xl text-neutral-800 italic dark:text-neutral-200">{p.title}</span>
    </div>
  )
}

function StackPill({ name }: { name: string }) {
  const icon = stackSlug[name]
  return (
    <div className="-ml-2 transition-all duration-300 first:ml-0 group-hover/stack:ml-1 first:group-hover/stack:ml-0">
      <div className="group/pill flex h-10 items-center overflow-hidden rounded-full border bg-muted dark:bg-accent">
        <span className="flex size-10 shrink-0 items-center justify-center">
          {icon ? (
            <BrandIcon slug={icon.slug} name={name} invertInDark={icon.invertInDark} className="size-5" />
          ) : (
            <span className="text-[10px] font-semibold text-neutral-500">{name.slice(0, 2)}</span>
          )}
        </span>
        <span className="max-w-0 overflow-hidden text-xs whitespace-nowrap text-primary transition-all duration-300 group-hover/pill:max-w-40 group-hover/pill:pr-3 dark:text-white">
          {name}
        </span>
      </div>
    </div>
  )
}

function ProjectCard({ p, list }: { p: Project; list: boolean }) {
  const st = statusOf(p)
  return (
    <article className={cn('group w-full', list ? 'grid gap-5 sm:grid-cols-[280px_1fr]' : 'max-w-[420px]')}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
        <ProjectCover p={p} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70" />
        <div className="absolute right-3 bottom-3 flex gap-2">
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${p.title} live`}
              className="flex size-10 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105"
            >
              <ArrowUpRight className="size-5" />
            </a>
          )}
          {p.githubUrl && (
            <a
              href={p.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${p.title} GitHub repository`}
              className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black"
            >
              <SocialGlyph icon="github" />
            </a>
          )}
        </div>
      </div>
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className={cn('font-serif text-2xl font-medium tracking-tight italic sm:text-3xl', list ? 'mt-1' : 'mt-7')}>
              {p.title}
            </h3>
            <p className="mt-1 text-xs font-medium tracking-wide text-neutral-500">{p.tagline}</p>
          </div>
          <Link
            to={`/projects/${p.slug}`}
            aria-label={`Read more about ${p.title}`}
            className={cn('shrink-0 text-neutral-500 transition-colors hover:text-foreground', list ? 'mt-2' : 'mt-8')}
          >
            <ArrowRight className="size-5 -rotate-45 transition-transform group-hover:rotate-0" />
          </Link>
        </div>
        <p className="mt-3 line-clamp-2 max-w-sm text-sm leading-6 text-neutral-500">{p.summary}</p>
        <div className="flex items-center justify-between">
          <div className="group/stack mt-5 flex items-center pl-2">
            {p.stack.slice(0, 4).map((s) => (
              <StackPill key={s} name={s} />
            ))}
          </div>
          <div
            className={cn(
              'mt-5 flex items-center gap-2 rounded-md border px-2 py-0.5',
              st.tone === 'green' ? 'border-green-500 bg-green-300/20' : 'border-amber-500 bg-amber-300/20',
            )}
          >
            <span className={cn('size-2 rounded-full', st.tone === 'green' ? 'bg-green-500' : 'bg-amber-500')} />
            <p className="text-sm">{st.label}</p>
          </div>
        </div>
      </div>
    </article>
  )
}

function ProjectsSection() {
  const [list, setList] = useState(false)
  const shown = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 4)
  return (
    <section className="mx-auto w-full max-w-3xl">
      <div className="flex items-center justify-between">
        <SectionTitle icon={<FolderGit2 />} className="mt-2">
          Projects
        </SectionTitle>
        <div className="mt-2 flex items-center gap-5 rounded-lg text-neutral-400">
          <button
            type="button"
            aria-label="List view"
            aria-pressed={list}
            onClick={() => setList(true)}
            className={cn('transition-colors hover:text-foreground', list && 'text-foreground')}
          >
            <List className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={!list}
            onClick={() => setList(false)}
            className={cn('transition-colors hover:text-foreground', !list && 'text-foreground')}
          >
            <LayoutGrid className="size-5" />
          </button>
        </div>
      </div>
      <div className={cn('mt-5 grid gap-5', list ? 'grid-cols-1 gap-10' : 'grid-cols-1 md:grid-cols-2')}>
        {shown.map((p) => (
          <ProjectCard key={p.slug} p={p} list={list} />
        ))}
      </div>
      <div className="mt-7 flex justify-center">
        <Link to="/projects" className={cn(outlineButton, 'my-5')}>
          Show all projects
        </Link>
      </div>
    </section>
  )
}

/* ─────────────────────────── Experience ─────────────────────────── */

function ExperienceSection() {
  const [open, setOpen] = useState<string | null>(null)
  const items = [...experience].sort((a, b) => (a.type === 'education' ? 1 : 0) - (b.type === 'education' ? 1 : 0))
  return (
    <section className="mx-auto w-full max-w-3xl">
      <SectionTitle icon={<Briefcase />} className="-ml-1.5">
        Experience
      </SectionTitle>
      <div className="relative mt-8">
        <div className="absolute -top-5 bottom-0 left-1.25 w-px bg-neutral-200 dark:bg-neutral-800" />
        <div className="flex flex-col gap-8">
          {items.map((e) => {
            const id = e.role + e.organization
            const isOpen = open === id
            return (
              <article key={id} className="group relative py-2">
                <span className="absolute top-3.5 left-0 z-10 size-2.75 rounded-full bg-neutral-500 ring-4 ring-background transition-colors group-hover:bg-foreground" />
                <div className="pl-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-sans text-base font-bold tracking-normal text-neutral-800 dark:text-neutral-200">
                          {e.role}
                        </h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-label={`Toggle ${e.role} details`}
                          onClick={() => setOpen(isOpen ? null : id)}
                          className="rounded-md p-1 text-neutral-400 transition hover:bg-neutral-800 hover:text-white"
                        >
                          <ChevronDown className={cn('size-4 transition-transform', isOpen && 'rotate-180')} />
                        </button>
                      </div>
                      <p className="mt-1 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                        {e.organization} · {e.location}
                      </p>
                    </div>
                    <p className="text-sm text-neutral-500 sm:text-right">{e.period}</p>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">{e.summary}</p>
                  <div
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300',
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                        {e.responsibilities.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {e.technologies.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-neutral-300 bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── GitHub activity ─────────────────────────── */

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }

const levelClass = [
  'bg-neutral-200 dark:bg-neutral-800',
  'bg-emerald-200 dark:bg-emerald-900',
  'bg-emerald-400 dark:bg-emerald-700',
  'bg-emerald-500 dark:bg-emerald-500',
  'bg-emerald-700 dark:bg-emerald-300',
]

function GithubActivity() {
  const user = profile.githubUsername
  const [days, setDays] = useState<Day[] | null>(null)
  const [total, setTotal] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let alive = true
    fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { total: Record<string, number>; contributions: Day[] }) => {
        if (!alive) return
        setDays(d.contributions)
        setTotal(d.total.lastYear ?? d.contributions.reduce((s, c) => s + c.count, 0))
      })
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [user])

  // Pad the front so columns are Sun→Sat weeks.
  const weeks: (Day | null)[][] = []
  if (days?.length) {
    const pad = new Date(days[0].date).getDay()
    const cells: (Day | null)[] = [...Array(pad).fill(null), ...days]
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  }

  return (
    <section className="mx-auto w-full max-w-3xl space-y-6">
      <div className="mt-5 mb-1 flex items-end justify-between md:items-center">
        <SectionTitle icon={<SocialGlyph icon="github" />}>Github Activity</SectionTitle>
        <a
          href={`https://github.com/${user}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-1 text-[12px] font-medium md:text-lg"
        >
          <span className="relative">
            View Profile
            <span className="absolute bottom-0 left-0 h-0.5 w-full origin-right scale-x-0 bg-current transition-all duration-200 ease-out group-hover:origin-left group-hover:scale-x-100" />
          </span>
          <ArrowUpRight className="size-4" />
        </a>
      </div>
      <div className="flex flex-col justify-between md:flex-row">
        <p className="mb-1">
          <b>{user}</b>&apos;s proof of progress
        </p>
        <div className="text-right">
          <span className="text-sm text-neutral-500 dark:text-neutral-400">
            {failed
              ? 'Activity unavailable right now'
              : total === null
                ? 'Loading coding activity...'
                : `${total.toLocaleString()} contributions in the last year`}
          </span>
        </div>
      </div>

      {!days && !failed && (
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <div className="mx-auto mb-4 size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <p className="text-sm text-muted-foreground">Fetching the latest data from GitHub</p>
          </div>
        </div>
      )}

      {days && (
        <div>
          <div className="overflow-x-auto pb-2">
            <div className="flex w-max gap-[3px]">
              {weeks.map((w, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {w.map((d, di) =>
                    d ? (
                      <span
                        key={d.date}
                        title={`${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`}
                        className={cn('size-[11px] rounded-[2px]', levelClass[d.level])}
                      />
                    ) : (
                      <span key={`p${di}`} className="size-[11px]" />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 flex items-center justify-end gap-1.5 text-xs text-neutral-500">
            Less
            {levelClass.map((c, i) => (
              <span key={i} className={cn('size-[11px] rounded-[2px]', c)} />
            ))}
            More
          </div>
        </div>
      )}
    </section>
  )
}

/* ─────────────────────────── Writing ─────────────────────────── */

function WritingSection() {
  return (
    <section className="mx-auto mt-10 w-full max-w-3xl">
      <SectionTitle icon={<BookOpenText />}>Writing</SectionTitle>
      <div className="flex flex-col gap-10 md:gap-0">
        {articles.slice(0, 3).map((a) => (
          <Link
            key={a.slug}
            to={`/writing/${a.slug}`}
            className="group flex flex-col gap-4 transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
          >
            <div className="flex min-w-0 flex-col gap-2">
              <h3 className="mt-7 font-serif text-lg font-semibold italic transition-colors group-hover:text-neutral-500 sm:text-3xl">
                {a.title}
              </h3>
              <p className="mt-2 line-clamp-1 max-w-xl text-xs text-neutral-500 sm:text-sm">{a.description}</p>
              <p className="flex items-center gap-1.5 text-xs text-neutral-500 sm:text-sm">
                <Calendar className="size-4" />
                <time>{a.publishedAt}</time>
                <span aria-hidden="true">·</span>
                {a.readingTime}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1 text-xs text-neutral-500 transition-colors group-hover:text-foreground sm:text-sm">
              <span className="whitespace-nowrap">Read More</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-7 flex justify-center">
        <Link to="/writing" className={cn(outlineButton, 'my-5')}>
          Show all writing
        </Link>
      </div>
    </section>
  )
}

/* ─────────────────────────── Tools ─────────────────────────── */

function Tools() {
  return (
    <section className="mx-auto my-10 mb-20 w-full max-w-3xl">
      <div className="flex items-end justify-between">
        <h2 className="mt-7 font-serif text-3xl font-semibold italic sm:text-4xl">Tools</h2>
        <p className="mt-2 text-base text-neutral-500">What I make things in</p>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
        {profile.tools.map((t) => (
          <div
            key={t.name}
            title={t.name}
            className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 p-2 ring ring-neutral-200 transition-transform hover:-translate-y-1 hover:scale-110 dark:bg-neutral-900 dark:ring-neutral-800"
          >
            <BrandIcon slug={t.slug} name={t.name} invertInDark={t.invertInDark} className="size-full object-contain" />
            <span className="sr-only">{t.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────── Link groups ─────────────────────────── */

function LinkGroup({ title, links }: (typeof profile.linkGroups)[number]) {
  return (
    <section className="mx-auto w-full max-w-3xl">
      <SectionTitle icon={title === 'Personal' ? <UserRound /> : title === 'Development' ? <Wrench /> : <Compass />}>
        {title}
      </SectionTitle>
      <div className="my-5 flex flex-col gap-3">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group flex items-center justify-between rounded-xl bg-neutral-100 p-3 px-5 ring ring-neutral-300 transition-colors hover:ring-neutral-400 dark:bg-neutral-900 dark:ring-neutral-700 dark:hover:ring-neutral-500"
          >
            <div>
              <h4 className="font-sans text-base font-semibold tracking-normal">{l.title}</h4>
              <p className="text-xs text-neutral-500">{l.description}</p>
            </div>
            <ArrowRight className="size-5 text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
          </Link>
        ))}
      </div>
    </section>
  )
}

