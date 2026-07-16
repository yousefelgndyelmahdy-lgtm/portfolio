import Image from 'next/image'
import { FileText, ExternalLink } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const papers = [
  {
    title: 'Applications of the Total Station Instrument',
    meta: 'Geological Surveying · Field Study',
    description:
      'A study on the uses and practical applications of the Total Station surveying instrument in geological fieldwork — covering how it measures angles and distances to map terrain and support accurate site analysis.',
    image: '/images/research-1.png',
    href: '/research/total-station.pdf',
    tags: ['Surveying', 'Fieldwork'],
  },
  {
    title: 'Radiation Handling and Detection Methods',
    meta: 'Radiation Safety · Applied Research',
    description:
      'A study on methods of dealing with radiation safely, along with the techniques and devices used to detect radioactive materials in geological and laboratory settings.',
    image: '/images/research-2.png',
    href: '/research/radiation-detection.pdf',
    tags: ['Radiation Safety', 'Detection Devices'],
  },
]

export function Research() {
  return (
    <section id="research" className="scroll-mt-20 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Academic Research
          </p>
          <h2 className="mt-3 max-w-2xl text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Selected geological studies
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {papers.map((paper, i) => (
            <Reveal key={paper.title} as="article" delay={i * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/50">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={paper.image}
                    alt={`Illustration for ${paper.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-accent-foreground/80">
                    {paper.meta}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-card-foreground">
                    {paper.title}
                  </h3>
                  <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {paper.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {paper.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={paper.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-medium text-primary transition-opacity hover:opacity-80"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    Read paper (PDF)
                    <ExternalLink className="size-3.5" aria-hidden="true" />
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
