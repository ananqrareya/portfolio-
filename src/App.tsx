import { FlagProvider } from "./flags";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Fusion from "./components/Fusion";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function App() {
  return (
    <FlagProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:text-signal-ink"
      >
        Skip to content
      </a>
      <Nav />
      <Hero />
      <main id="main">
        <Experience />
        <Fusion />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="bg-surface/60 text-muted">
        <div className="mx-auto max-w-[88rem] border-t border-line px-5 py-8 text-sm sm:px-8">
          <p>© {new Date().getFullYear()} Anan Qrareya</p>
        </div>
      </footer>
    </FlagProvider>
  );
}
