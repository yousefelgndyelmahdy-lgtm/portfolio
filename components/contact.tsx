import { MessageCircle, Mail } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Contact
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s build something together
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Whether you have a web project in mind or want to talk geology and
            data, I&apos;m just one message away.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/201093878571"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              href="mailto:yousefelgndyelmahdy@gmail.com"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-border bg-transparent px-8 py-4 text-base font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-card sm:w-auto"
            >
              <Mail className="size-5" aria-hidden="true" />
              Email Me
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
