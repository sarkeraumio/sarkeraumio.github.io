import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { activities, categories, experience } from './data'
import { DesignGallery } from './DesignGallery'
import {
  ActivityCard,
  CategoryGrid,
  ExperienceItem,
  Footer,
  Hero,
  Navbar,
  ProjectCard,
  SectionLabel,
} from './components'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <section id="experience" className="mx-auto mt-20 max-w-6xl scroll-mt-32 px-4">
        <SectionLabel>Work experience</SectionLabel>
        <ol className="relative mt-8 space-y-12 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-line">
          {experience.map((e) => (
            <ExperienceItem key={e.company + e.role} item={e} />
          ))}
        </ol>
      </section>
      <section id="activities" className="mx-auto mt-20 max-w-6xl scroll-mt-32 px-4">
        <SectionLabel>Extra-curricular activities</SectionLabel>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {activities.map((a) => (
            <ActivityCard key={a.title} item={a} />
          ))}
        </div>
      </section>
    </>
  )
}

function CategoryPage() {
  const { slug } = useParams()
  const index = categories.findIndex((c) => c.slug === slug)
  const category = categories[index]

  if (!category) {
    return (
      <div className="mx-auto mt-24 max-w-6xl px-4 text-center">
        <p className="text-ink-soft">Page not found.</p>
        <Link to="/" className="mt-4 inline-block font-semibold underline">
          Back home
        </Link>
      </div>
    )
  }

  return (
    <section className="mx-auto mt-12 max-w-6xl px-4">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-ink-soft hover:text-ink">
        <ArrowLeft size={14} /> Back
      </Link>
      <div className="mt-6 flex items-baseline gap-4">
        <span className="font-mono text-4xl font-medium text-ink/25">{String(index + 1).padStart(2, '0')}</span>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{category.title}</h1>
      </div>
      <p className="mt-3 max-w-2xl text-ink-soft">{category.blurb}</p>
      {category.designs ? (
        <DesignGallery groups={category.designs} />
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {category.projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      )}
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CategoryPage />} />
          <Route path="*" element={<CategoryPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
