import { GraduationCap, Code2, Layers } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Geology & Mining',
    description: 'Third-year Petroleum Geology & Mining student.',
  },
  {
    icon: Code2,
    title: 'Freelance Developer',
    description: 'Full platforms from database design to deployment.',
  },
  {
    icon: Layers,
    title: 'Real-world focus',
    description: 'Turning technical knowledge into tools people use.',
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            About
          </p>
          <h2 className="mt-3 max-w-2xl text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Where earth science meets the web
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              {
                "I'm Yousef, a Petroleum Geology & Mining student based in Egypt, currently entering my third year of study. Alongside my academic path in geology, I work as a freelance web developer, building full platforms from the ground up — from database design to deployment. I'm passionate about combining technical knowledge with practical, real-world applications, whether that's analyzing geological data or building tools people actually use."
              }
            </p>
          </Reveal>

          <Reveal className="flex flex-col gap-4" delay={120}>
            {highlights.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-xl border border-border bg-card p-4"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <item.icon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-card-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
