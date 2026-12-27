import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react'
import type { Design, DesignGroup } from './data'

export function DesignGallery({ groups }: { groups: DesignGroup[] }) {
  const all = groups.flatMap((g) => g.rows.flat())
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <p className="mt-2 text-sm text-ink-soft">Click any design to see it larger.</p>
      <div className="mt-8 space-y-6">
        {groups.map((g) => (
          <DesignGroupCard key={g.org} group={g} onOpen={(d) => setOpen(all.indexOf(d))} />
        ))}
      </div>
      {open !== null && <Lightbox designs={all} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  )
}

function DesignGroupCard({ group, onOpen }: { group: DesignGroup; onOpen: (d: Design) => void }) {
  return (
    <article className="relative rounded-2xl border border-line bg-card p-5 md:p-8">
      <span aria-hidden className="absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-accent/50" />
      <span aria-hidden className="absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-accent/50" />

      <h2 className="text-xl font-bold tracking-tight">{group.org}</h2>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-ink-soft">
        <span className="font-medium text-ink">{group.subtitle}</span>
        <span className="inline-flex items-center gap-1">
          <MapPin size={12} /> {group.location}
        </span>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-relaxed text-ink-soft">
        {group.bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
            {b}
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-4">
        {group.rows.map((row) => (
          // Widths follow each picture's shape, so a row lines up without cropping.
          // On phones, pictures stack, or go two by two when a row has more than two.
          <div key={row[0].src} className="flex flex-wrap gap-4 sm:flex-nowrap">
            {row.map((d) => (
              <button
                key={d.src}
                type="button"
                onClick={() => onOpen(d)}
                aria-label={`Enlarge ${d.title}`}
                style={{ flexGrow: (10 * d.width) / d.height }}
                className={`group min-w-0 cursor-zoom-in text-left sm:basis-0 ${row.length > 2 ? 'basis-2/5' : 'basis-full'}`}
              >
                <img
                  src={d.src}
                  alt={d.title}
                  width={d.width}
                  height={d.height}
                  loading="lazy"
                  className="h-auto w-full rounded-xl border border-line bg-white transition group-hover:border-ink/40 group-hover:shadow-lg group-hover:shadow-ink/10"
                />
                <span className="mt-2 block text-xs text-ink-soft group-hover:text-ink">{d.title}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </article>
  )
}

export function Lightbox({
  designs,
  index,
  onChange,
  onClose,
}: {
  designs: Pick<Design, 'title' | 'src'>[]
  index: number
  onChange: (i: number) => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const design = designs[index]
  const go = (d: number) => onChange((index + d + designs.length) % designs.length)

  // showModal gives us Escape to close, and keeps keyboard focus inside.
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.documentElement.style.overflow = ''
    }
  }, [])

  const button = 'grid h-10 w-10 place-items-center rounded-full bg-card text-ink shadow hover:bg-white'

  return (
    <dialog
      ref={ref}
      aria-label={design.title}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest('button, img')) onClose()
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/90 p-4 backdrop:bg-transparent"
    >
      <div className="flex h-full flex-col items-center justify-center gap-4">
        <img src={design.src} alt={design.title} className="min-h-0 max-w-full rounded-lg object-contain" />
        <div className="flex shrink-0 items-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous design" className={button}>
            <ChevronLeft size={18} />
          </button>
          <p className="w-48 text-center text-sm text-paper">
            {design.title}
            <span className="block font-mono text-[11px] text-paper/70">
              {index + 1} / {designs.length}
            </span>
          </p>
          <button type="button" onClick={() => go(1)} aria-label="Next design" className={button}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <button type="button" onClick={onClose} aria-label="Close" className={`${button} absolute right-4 top-4`}>
        <X size={18} />
      </button>
    </dialog>
  )
}
