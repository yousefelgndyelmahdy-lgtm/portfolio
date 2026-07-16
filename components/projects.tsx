import { ExternalLink, Gem } from 'lucide-react'
import { Reveal } from '@/components/reveal'

interface Project {
  title: string
  description: string
  embedUrl: string
  liveUrl: string
  tech: string[]
}

const projects: Project[] = [
  {
    title: 'BlackWolves',
    description:
      'A trading education platform built entirely from the ground up — course delivery, user accounts, media hosting and a polished dashboard. Designed to teach traders with structured lessons and real-time content.',
    embedUrl: 'https://blackwolves-one.vercel.app',
    liveUrl: 'https://blackwolves-one.vercel.app',
    tech: ['Next.js', 'Supabase', 'Cloudinary', 'Vercel'],
  },
  {
    title: 'Ore & Gemstone Showcase',
    description:
      'A catalog site that displays ore and gemstone samples with high-resolution imagery and detailed geological information — merging my geology background with clean, browsable web design.',
    embedUrl: 'https://ywsfaljnral746-blip.github.io/Ore-gemestones.ksu.sci.Y/',
    liveUrl: 'https://ywsfaljnral746-blip.github.io/Ore-gemestones.ksu.sci.Y/',
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
  },
]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Web Development
          </p>
          <h2 className="mt-3 max-w-2xl text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Platforms I&apos;ve built
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-8">
          {projects.map((project, i) => (
            <Reveal key={project.title} as="article" delay={i * 100}>
              <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/50 lg:grid-cols-2">
                <div
                  className={`p-4 sm:p-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-background">
                    <iframe
                      src={project.embedUrl}
                      title={`Live preview of ${project.title}`}
                      loading="lazy"
                      className="absolute left-0 top-0 h-full w-full"
                      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-8">
                  <div className="flex items-center gap-2 text-primary">
                    <Gem className="size-5" aria-hidden="true" />
                    <h3 className="font-serif text-2xl font-semibold text-card-foreground">
                      {project.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Visit Live Site
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
