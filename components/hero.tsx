import Image from 'next/image'
import { ArrowDown, MapPin } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* subtle geological strata backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(180deg, var(--color-primary) 0px, var(--color-primary) 1px, transparent 1px, transparent 42px)',
        }}
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-2">
        <Reveal className="order-2 md:order-1">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <MapPin className="size-3.5 text-primary" aria-hidden="true" />
            Based in Egypt
          </p>
          <h1 className="text-balance font-serif text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Yousef El-Gendy El-Mahdy
          </h1>
          <p className="mt-4 text-lg font-medium text-primary sm:text-xl">
            Petroleum Geology &amp; Mining Student{' '}
            <span className="text-muted-foreground">|</span> Web Developer
          </p>
          <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Bridging the earth sciences and the web — analyzing geological data
            by day and building full-stack platforms from the ground up.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View my work
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Learn more
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal className="order-1 flex justify-center md:order-2" delay={120}>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full bg-accent/20 blur-2xl"
            />
            <div className="relative aspect-square w-56 overflow-hidden rounded-full border-2 border-primary/40 sm:w-72 lg:w-80">
              <Image
                src="/profile.jpg"
                alt="Portrait of Yousef El-Gendy El-Mahdy"
                fill
                priority
                sizes="(max-width: 640px) 14rem, 20rem"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
