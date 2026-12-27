import { useEffect, useId, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Box,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircuitBoard,
  Download,
  Image as ImageIcon,
  Mail,
  MapPin,
  Palette,
  Phone,
} from 'lucide-react'
import { Lightbox } from './DesignGallery'
import { categories, profile, type Activity, type Category, type Experience, type Project } from './data'

/* ───────────────────────── Navbar ───────────────────────── */

// Sections on the home page that the navbar links to.
const HOME_SECTIONS = [
  { id: 'experience', label: 'Experience' },
  { id: 'activities', label: 'Activities' },
]

// Which home section is currently on screen (for highlighting the navbar).
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    if (!enabled) {
      setActive(null)
      return
    }
    const onScroll = () => {
      let current: string | null = null
      for (const s of HOME_SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [enabled])
  return active
}

export function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const onHome = pathname === '/'
  const activeSection = useActiveSection(onHome)

  const pill = (isActive: boolean) =>
    `shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
      isActive ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink hover:bg-ink/5'
    }`

  const goToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    if (onHome) {
      // Already on the home page: scroll there (works on repeat clicks too).
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState(window.history.state, '', `/#${id}`)
    } else {
      navigate(`/#${id}`)
    }
  }

  const goHome = (e: React.MouseEvent) => {
    if (onHome) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      window.history.replaceState(window.history.state, '', '/')
    }
  }

  return (
    <header className="sticky top-4 z-50 flex justify-center px-3">
      <nav className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-line bg-card/85 p-1 shadow-sm backdrop-blur-md md:flex-nowrap md:rounded-full">
        <NavLink to="/" end onClick={goHome} className={({ isActive }) => pill(isActive && !activeSection)}>
          Home
        </NavLink>
        {categories.map((c) => (
          <NavLink key={c.slug} to={`/work/${c.slug}`} className={({ isActive }) => pill(isActive)}>
            {c.navLabel}
          </NavLink>
        ))}
        <span className="mx-1 hidden h-4 w-px shrink-0 bg-line md:block" />
        {HOME_SECTIONS.map((s) => (
          <a key={s.id} href={`/#${s.id}`} onClick={goToSection(s.id)} className={pill(activeSection === s.id)}>
            {s.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function IconButton({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-card text-ink transition hover:-translate-y-0.5 hover:border-ink/40"
    >
      {children}
    </a>
  )
}

export function Hero() {
  const [first, ...rest] = profile.name.split(' ')
  return (
    <section className="mx-auto mt-10 max-w-6xl px-4">
      <div className="grid items-center gap-10 rounded-3xl border border-line bg-card p-8 shadow-[0_1px_0_rgba(0,0,0,0.03)] md:grid-cols-[280px_1fr] md:p-14">
        <div className="mx-auto">
          <div className="relative grid h-56 w-56 place-items-center overflow-hidden rounded-full border-[3px] border-ink bg-ink/5 md:h-64 md:w-64">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
            ) : (
              <span className="font-mono text-5xl font-medium text-ink/70">{initials(profile.name)}</span>
            )}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">{profile.headline}</p>
          <h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Hey! I am
            <br />
            {first} <span className="text-accent">{rest.join(' ')}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{profile.bio}</p>
          {profile.bio2 && (
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{profile.bio2}</p>
          )}
          <p className="mt-4 text-sm font-semibold">{profile.status}</p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {profile.cvUrl ? (
              <a
                href={profile.cvUrl}
                download
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-ink/90"
              >
                <Download size={16} /> Download CV
              </a>
            ) : (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-ink/90"
              >
                <Mail size={16} /> Get in touch
              </a>
            )}
            <IconButton href={profile.linkedin} label="LinkedIn">
              <span className="text-sm font-bold">in</span>
            </IconButton>
            <IconButton href={profile.github} label="GitHub">
              <span className="font-mono text-xs font-semibold">gh</span>
            </IconButton>
            {profile.orcid && (
              <IconButton href={profile.orcid} label="ORCID">
                <span className="font-mono text-xs font-semibold">iD</span>
              </IconButton>
            )}
            {profile.researchgate && (
              <IconButton href={profile.researchgate} label="ResearchGate">
                <span className="text-xs font-bold">RG</span>
              </IconButton>
            )}
            <IconButton href={`mailto:${profile.email}`} label="Email">
              <Mail size={16} />
            </IconButton>
            {profile.phone && (
              <IconButton href={`tel:${profile.phone.replace(/\s/g, '')}`} label="Phone">
                <Phone size={16} />
              </IconButton>
            )}
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-soft">
            <MapPin size={13} /> {profile.location}
          </p>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Category cards ───────────────────────── */

const categoryIcons = { robot: Bot, circuit: CircuitBoard, box: Box, palette: Palette }

export function CategoryGrid() {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-4">
      <SectionLabel>Explore the work</SectionLabel>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {categories.map((c, i) => (
          <CategoryCard key={c.slug} category={c} index={i} />
        ))}
      </div>
    </section>
  )
}

function CategoryCard({ category, index }: { category: Category; index: number }) {
  const Icon = categoryIcons[category.icon]
  return (
    <Link
      to={`/work/${category.slug}`}
      className="group relative flex flex-col rounded-2xl border border-line bg-card p-7 transition hover:-translate-y-1 hover:border-ink/40 hover:shadow-lg hover:shadow-ink/5"
    >
      {/* drawing-sheet corner marks */}
      <span aria-hidden className="absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-accent/50" />
      <span aria-hidden className="absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-accent/50" />

      <div className="flex items-start justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-paper text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
          <Icon size={22} strokeWidth={1.75} />
        </span>
        <span className="font-mono text-xs text-ink-soft">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <h3 className="mt-6 text-xl font-bold tracking-tight">{category.title}</h3>
      <p className="mt-1 font-mono text-xs text-ink-soft">{category.countLabel}</p>
      <span aria-hidden className="mt-4 h-px w-8 bg-accent transition-all group-hover:w-14" />
      <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{category.blurb}</p>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {category.previews.map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            loading="lazy"
            className="aspect-[4/3] w-full rounded-lg border border-line bg-white object-cover"
          />
        ))}
      </div>

      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        View work
        <ArrowRight size={16} className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  )
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">{children}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}

/* ───────────────────────── Carousel ───────────────────────── */

export function Carousel({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0)
  const total = Math.max(images.length, 1)
  const go = (d: number) => setI((v) => (v + d + total) % total)

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-ink/[0.04]">
      {images.length ? (
        <img
          src={images[i]}
          alt={`${alt} — image ${i + 1}`}
          loading="lazy"
          className="h-full w-full bg-white object-contain"
        />
      ) : (
        <div className="grid h-full w-full place-items-center text-ink/30">
          <div className="flex flex-col items-center gap-2">
            <ImageIcon size={28} />
            <span className="font-mono text-[11px] uppercase tracking-wider">Add images in data.ts</span>
          </div>
        </div>
      )}
      {images.length > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next image"
            className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow"
          >
            <ChevronRight size={16} />
          </button>
        </>
      )}
      <span className="absolute bottom-2 right-2 rounded-full bg-ink/80 px-2 py-0.5 font-mono text-[10px] text-paper">
        {i + 1} / {total}
      </span>
    </div>
  )
}

/* ───────────────────────── Project card ───────────────────────── */

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-2xl border border-line bg-card p-4">
      {project.images.length > 0 && <Carousel images={project.images} alt={project.title} />}
      <div className={`${project.images.length > 0 ? 'mt-4' : 'mt-1'} flex items-start justify-between gap-3`}>
        <h4 className="font-semibold">
          {project.title}
          {project.status && (
            <span className="ml-2 inline-block whitespace-nowrap rounded-full bg-accent/10 px-2 py-0.5 align-middle font-mono text-[10px] font-medium text-accent">
              {project.status}
            </span>
          )}
        </h4>
        {project.link && (
          <a
            href={project.link.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-ink-soft hover:text-ink"
          >
            {project.link.label} <ArrowUpRight size={13} />
          </a>
        )}
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{project.summary}</p>
      {project.details && (
        <ul className="mt-2 space-y-1 text-sm leading-relaxed text-ink-soft">
          {project.details.map((d) => (
            <li key={d} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
              {d}
            </li>
          ))}
        </ul>
      )}
      {project.tags && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-ink-soft">
              {t}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}

/* ───────────────────────── Experience drop-downs ───────────────────────── */

export function ExperienceItem({ item, defaultOpen = false }: { item: Experience; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()

  return (
    <li
      className={`rounded-2xl border bg-card transition-colors ${open ? 'border-ink/30' : 'border-line hover:border-ink/30'}`}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
          className="flex w-full cursor-pointer items-start justify-between gap-4 rounded-2xl p-5 text-left md:px-7"
        >
          <span className="min-w-0">
            <span className="block text-lg font-semibold leading-snug">{item.company}</span>
            <span className="mt-0.5 block text-sm font-medium text-ink">{item.role}</span>
            <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-normal text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} /> {item.dates}
              </span>
              {item.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} /> {item.location}
                </span>
              )}
            </span>
          </span>
          <ChevronDown
            size={20}
            aria-hidden
            className={`mt-1 shrink-0 text-ink-soft transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </h3>

      {/* Animating the grid row from 0fr to 1fr slides the panel to its natural height. */}
      <div
        id={panelId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <div className="mx-5 border-t border-line pb-6 pt-4 md:mx-7">
            {item.bullets && (
              <ul className="space-y-1 text-sm leading-relaxed text-ink-soft">
                {item.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
            {item.images && (
              <PictureGrid images={item.images} title={item.company} />
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

// All pictures at once; clicking one enlarges it.
function PictureGrid({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <div className={`mx-auto mt-4 grid grid-cols-2 gap-3 md:gap-4 ${images.length === 4 ? 'lg:grid-cols-4' : images.length > 2 ? 'lg:grid-cols-3' : 'max-w-3xl'}`}>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Enlarge picture ${i + 1} of ${images.length}`}
            className="cursor-zoom-in overflow-hidden rounded-xl border border-line bg-white transition hover:border-ink/40 hover:shadow-lg hover:shadow-ink/10"
          >
            <img src={src} alt={`${title}, picture ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-contain" />
          </button>
        ))}
      </div>
      {open !== null && (
        <Lightbox
          designs={images.map((src) => ({ src, title }))}
          index={open}
          onChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  )
}

/* ───────────────────────── Activities ───────────────────────── */

export function ActivityCard({ item }: { item: Activity }) {
  return (
    <article className="rounded-2xl border border-line bg-card p-5">
      <h3 className="font-semibold">{item.title}</h3>
      <ul className="mt-2 space-y-1 text-sm leading-relaxed text-ink-soft">
        {item.bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
            {b}
          </li>
        ))}
      </ul>
    </article>
  )
}

/* ───────────────────────── Footer ───────────────────────── */

export function Footer() {
  return (
    <footer className="mx-auto mt-24 max-w-6xl px-4 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-xs text-ink-soft">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href={`mailto:${profile.email}`} className="hover:text-ink">
          {profile.email}
        </a>
      </div>
      <p className="mt-6 text-center text-xs text-ink-soft">
        Design inspired by Mushfique Tanzim Muztaba. If you want to check his original website, you can find it{' '}
        <a
          href="https://mushfique-portfolio.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-accent underline underline-offset-2 hover:text-ink"
        >
          here
        </a>
        .
      </p>
    </footer>
  )
}
