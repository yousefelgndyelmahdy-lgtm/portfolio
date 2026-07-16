import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Research } from '@/components/research'
import { Projects } from '@/components/projects'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Research />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()}
            {' Yousef El-Gendy El-Mahdy · Petroleum Geology & Mining · Web Development.'}
          </p>
        </div>
      </footer>
    </>
  )
}
