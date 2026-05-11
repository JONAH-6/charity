// /home/jonah/charity/web/src/layouts/MainLayout/MainLayout.tsx
import { useState, useEffect } from 'react'

import { Menu, X, ChevronRight } from 'lucide-react'

import { Link, NavLink, routes } from '@redwoodjs/router'

import AnimatedBackground from 'src/components/AnimatedBackground'

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const navItems = [
    { name: 'HOME', to: routes.home?.() || '/' },
    { name: 'DONATE', to: routes.donate?.() || '/donate' },
    { name: 'ABOUT', to: routes.about?.() || '/about' },
    {
      name: 'FOLLOW ON X',
      url: 'https://x.com/didcoin_dev?s=21&t=la6H3-FYtNW5OsjEl1ckIQ',
    },
  ]

  // Desktop nav item styling (unchanged)
  const baseClass = (isActive?: boolean) =>
    `relative rounded-xl px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-300 lg:px-5 ${
      isActive
        ? 'border border-amber-500/30 bg-amber-500/20 text-amber-300 shadow-lg shadow-amber-500/10'
        : 'border border-transparent text-white/80 hover:border-white/20 hover:bg-white/10 hover:text-white'
    }`

  // Mobile nav item styling - smaller padding and font
  const mobileBaseClass = (isActive?: boolean) =>
    `group flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-all duration-300 ${
      isActive
        ? 'border border-amber-500/30 bg-amber-500/20 text-amber-300'
        : 'border border-transparent text-white/80 hover:border-white/20 hover:bg-white/10'
    }`

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />

      <div className="relative z-10">
        <header
          className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
            scrolled
              ? 'border-b border-white/10 bg-black/70 shadow-2xl backdrop-blur-xl'
              : 'bg-black/30 backdrop-blur-md'
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-2 py-2 sm:px-4 sm:py-3 md:py-4">
            <Link
              to={routes.home?.() || '/'}
              className="flex items-center gap-1 text-base font-bold transition-all duration-300 hover:scale-105 sm:gap-2 sm:text-xl md:text-2xl"
            >
              <img
                src="photo_6037578254505414157_y-removebg-preview.png"
                alt="Dopamine in Dog logo"
                className="ml-0 h-10 w-10 rounded-full object-contain shadow-lg sm:ml-2 sm:h-14 sm:w-14 md:ml-4 md:h-20 md:w-20"
              />
              <span className="whitespace-nowrap bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent">
                $DiD
              </span>
            </Link>

            {/* Desktop Navigation - hidden on mobile */}
            <nav className="hidden items-center gap-4 md:flex lg:gap-6">
              {navItems.map((item) => {
                if (item.url) {
                  return (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={baseClass()}
                    >
                      {item.name}
                    </a>
                  )
                }
                return (
                  <NavLink
                    key={item.name}
                    to={item.to}
                    className={({ isActive }) => baseClass(isActive)}
                  >
                    {item.name}
                  </NavLink>
                )
              })}
            </nav>

            {/* Mobile menu button - smaller on mobile */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative z-50 rounded-xl p-1 text-white transition-all hover:bg-white/10 active:scale-95 sm:p-2 md:hidden"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              ) : (
                <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
              )}
            </button>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 z-40 transition-all duration-500 ease-out md:hidden ${
            isMenuOpen
              ? 'pointer-events-auto bg-black/70 opacity-100 backdrop-blur-md'
              : 'pointer-events-none bg-black/0 opacity-0 backdrop-blur-0'
          }`}
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Slide-in Panel from RIGHT - width reduced slightly */}
        <div
          className={`fixed bottom-0 right-0 top-0 z-50 w-64 transition-transform duration-500 sm:w-72 md:hidden ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            transitionTimingFunction: 'cubic-bezier(0.34, 1.2, 0.64, 1)',
          }}
        >
          <div className="relative h-full w-full border-l border-white/20 bg-gradient-to-b from-black/95 via-black/90 to-black/95 shadow-2xl backdrop-blur-xl">
            <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-amber-500/0 via-amber-400/50 to-amber-500/0" />

            <div className="flex items-center justify-between border-b border-white/10 p-4 sm:p-5">
              <span className="text-xs font-medium text-amber-300/80 sm:text-sm">
                Menu
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="rounded-full p-1 text-white/70 transition-all hover:scale-110 hover:bg-white/10 sm:p-2"
              >
                <X className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 p-4 sm:p-5">
              {navItems.map((item, idx) => {
                const transitionStyle = {
                  transitionDelay: `${idx * 80}ms`,
                  transform: isMenuOpen ? 'translateX(0)' : 'translateX(20px)',
                  opacity: isMenuOpen ? 1 : 0,
                }

                if (item.url) {
                  return (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={mobileBaseClass()}
                      onClick={() => setIsMenuOpen(false)}
                      style={transitionStyle}
                    >
                      <span>{item.name}</span>
                      <ChevronRight className="h-3 w-3 transition-all duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4" />
                    </a>
                  )
                }

                return (
                  <NavLink
                    key={item.name}
                    to={item.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) => mobileBaseClass(isActive)}
                    style={transitionStyle}
                  >
                    <span>{item.name}</span>
                    <ChevronRight className="h-3 w-3 transition-all duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4" />
                  </NavLink>
                )
              })}
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 text-center sm:p-6">
              <div className="rounded-xl bg-white/5 p-2 backdrop-blur-sm sm:p-3">
                <p className="text-[10px] leading-relaxed text-white/50 sm:text-xs">
                  🐕 Every tap helps save dogs.
                  <br />
                  <span className="text-amber-400/60">#DopamineInDog</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main content - reduced padding on mobile */}
        <main className="mx-auto max-w-7xl px-2 pt-16 sm:px-4 sm:pt-20 md:pt-24">
          {children}
        </main>

        {/* Footer - smaller padding and text on mobile */}
        <footer className="mt-8 border-t border-white/10 bg-black/40 py-4 text-center text-xs text-white/60 backdrop-blur-sm sm:mt-12 sm:py-6 sm:text-sm md:mt-16">
          <p className="px-2">
            🐕 Dopamine in Dog — fighting for every wag. Donations in SOL only.
          </p>
          <p className="mt-1 px-2 sm:mt-2">
            $DiD coming soon. Not financial advice.
          </p>
          <div className="mt-3 flex justify-center gap-3 sm:mt-4 sm:gap-6">
            <Link to={routes.home?.() || '/'} className="hover:text-amber-400">
              Home
            </Link>
            <Link
              to={routes.donate?.() || '/donate'}
              className="hover:text-amber-400"
            >
              Donate
            </Link>
            <Link
              to={routes.about?.() || '/about'}
              className="hover:text-amber-400"
            >
              About
            </Link>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default MainLayout
