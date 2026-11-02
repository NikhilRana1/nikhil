'use client';

import HeroBackdrop from './HeroBackdrop';
import { MagneticButton } from './ScrollAnimations';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ground px-0 pb-20 pt-24 sm:pb-28 sm:pt-28">
      {/* pt clears the fixed 80px navbar; pb reserves the strip the "Scroll Down"
          cue sits in, so on short phones the content is pushed apart from both
          rather than sliding under them. */}
      {/* NR particle field on tablet/desktop, a light CSS backdrop on phones */}
      <HeroBackdrop />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-5 text-center sm:space-y-8">
          
          {/* Greeting Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-tint border border-accent/25 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-accent text-sm font-medium tracking-wide">
              Available for opportunities
            </span>
          </div>

          {/* Main Heading with Staggered Animation */}
          <div className="space-y-4">
            <h1 className="font-display text-[clamp(2.25rem,10.5vw,3rem)] sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance">
              <span className="block text-ink animate-slide-up opacity-0 [animation-delay:200ms] [animation-fill-mode:forwards]">
                Hi, I&apos;m
              </span>
              <span className="block text-accent animate-slide-up opacity-0 [animation-delay:400ms] [animation-fill-mode:forwards]">
                Nikhil Rana
              </span>
            </h1>
          </div>

          {/* Typing Effect Subtitle */}
          <div className="flex min-h-14 items-center justify-center sm:h-16">
            <p className="font-mono text-base leading-relaxed text-graphite animate-slide-up opacity-0 [animation-delay:600ms] [animation-fill-mode:forwards] sm:text-xl md:text-2xl">
              <span className="sm:hidden">Full Stack Developer<br />&amp; UI/UX Enthusiast</span>
              <span className="hidden animate-typing overflow-hidden whitespace-nowrap border-r-4 border-accent pr-1 sm:inline-block">
                Full Stack Developer & UI/UX Enthusiast
              </span>
            </p>
          </div>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-muted leading-relaxed animate-fade-in-up opacity-0 [animation-delay:800ms] [animation-fill-mode:forwards]">
            Crafting beautiful, performant web experiences with modern technologies.
            Passionate about clean code, elegant design, and solving complex problems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center pt-2 sm:pt-4 animate-fade-in-up opacity-0 [animation-delay:1000ms] [animation-fill-mode:forwards]">
            <MagneticButton
              as="a"
              href="#projects"
              strength={0.4}
              className="group relative px-8 py-4 bg-accent text-surface rounded-lg font-semibold overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-accent/30"
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-accent-strong opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              strength={0.4}
              className="group px-8 py-4 bg-surface text-ink rounded-lg font-semibold border border-line transition-all duration-300 hover:border-accent hover:text-accent"
            >
              <span className="flex items-center gap-2">
                Get In Touch
                <svg className="w-5 h-5 transition-transform group-hover:rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </MagneticButton>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 justify-center pt-4 sm:pt-8 animate-fade-in opacity-0 [animation-delay:1200ms] [animation-fill-mode:forwards]">
            <MagneticButton
              as="a"
              href="https://github.com/Nikhilrana1"
              target="_blank"
              rel="noopener noreferrer"
              strength={0.5}
              className="group w-12 h-12 flex items-center justify-center rounded-full bg-surface border border-line transition-all duration-300 hover:border-accent"
              aria-label="GitHub"
            >
              <svg className="w-6 h-6 text-graphite group-hover:text-accent transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </MagneticButton>

            <MagneticButton
              as="a"
              href="https://www.linkedin.com/in/nikhil-rana-9352352b3/"
              target="_blank"
              rel="noopener noreferrer"
              strength={0.5}
              className="group w-12 h-12 flex items-center justify-center rounded-full bg-surface border border-line transition-all duration-300 hover:border-accent"
              aria-label="LinkedIn"
            >
              <svg className="w-6 h-6 text-graphite group-hover:text-accent transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </MagneticButton>

            {/* <MagneticButton
              as="a"
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              strength={0.5}
              className="group w-12 h-12 flex items-center justify-center rounded-full bg-surface border border-line transition-all duration-300 hover:border-accent"
              aria-label="Twitter"
            >
              <svg className="w-6 h-6 text-graphite group-hover:text-accent transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </MagneticButton> */}

            <MagneticButton
              as="a"
              href="mailto:nikhilrana7885@gmail.com"
              strength={0.5}
              className="group w-12 h-12 flex items-center justify-center rounded-full bg-surface border border-line transition-all duration-300 hover:border-accent"
              aria-label="Email"
            >
              <svg className="w-6 h-6 text-graphite group-hover:text-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </MagneticButton>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-muted">
          <span className="text-sm font-medium">Scroll Down</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
