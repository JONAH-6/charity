// /home/jonah/charity/web/src/pages/HomePage/HomePage.tsx
import {
  Heart,
  Shield,
  Zap,
  Coins,
  Rocket,
  Infinity,
  BadgeDollarSign,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react'

import { CopyAddress } from 'src/components/CopyAddress'
import MainLayout from 'src/layouts/MainLayout'

const DONATION_ADDRESS = 'CXBcjoZR96aG1bZUxWREkDAiTbBvxw43BjM5bjX7MsLV'

const HomePage = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <MainLayout>
      {/* Simple Nav Bar */}

      {/* Hero Section */}
      <section
        id="hero"
        className="relative overflow-hidden py-12 text-center sm:py-16 md:py-20 lg:py-24"
      >
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 inline-block rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-sm sm:text-sm">
            🐕 Solana Charity Token
          </div>
          <h1 className="bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl md:text-6xl lg:text-7xl">
            every trade
            <br />
            helps save a dog
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:mt-6 sm:text-lg md:text-xl">
            A community-driven charity token on Solana.
            <br />
            Every transaction helps support dogs battling Parvo and other
            critical illnesses.
            <br />
            <strong>No private team allocation. No limits.</strong> Built to
            support the mission long-term.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4">
            <button
              onClick={() => window.open('https://pump.fun', '_blank')}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2 text-sm font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-amber-500/25 sm:px-6 sm:py-2.5 sm:text-base md:px-8 md:py-3"
            >
              BUY ON PUMP.FUN
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 sm:px-6 sm:py-2.5 sm:text-base md:px-8 md:py-3"
            >
              HOW IT WORKS
            </button>
            <button
              onClick={() => scrollToSection('donate')}
              className="rounded-full border border-amber-400/50 bg-amber-500/20 px-5 py-2 text-sm font-bold text-amber-300 backdrop-blur-sm transition-all hover:bg-amber-500/30 sm:px-6 sm:py-2.5 sm:text-base md:px-8 md:py-3"
            >
              DONATE SOL
            </button>
          </div>
        </div>
      </section>

      {/* WHY $DID – Core Promise Cards */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
            <div className="group rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:bg-white/10 sm:p-6">
              <Shield className="mb-3 h-8 w-8 text-amber-400 sm:h-9 sm:w-9 md:h-10 md:w-10" />
              <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">
                01 — No Team Allocation
              </h3>
              <p className="text-sm text-white/60 sm:text-base">
                0% reserved for developers or insiders. The mission always comes
                first.
              </p>
            </div>
            <div className="group rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:bg-white/10 sm:p-6">
              <Infinity className="mb-3 h-8 w-8 text-amber-400 sm:h-9 sm:w-9 md:h-10 md:w-10" />
              <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">
                02 — Unlimited Charity Growth
              </h3>
              <p className="text-sm text-white/60 sm:text-base">
                The more activity the project gets, the more support goes toward
                helping dogs in need.
              </p>
            </div>
            <div className="group rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:bg-white/10 sm:p-6">
              <Heart className="mb-3 h-8 w-8 text-amber-400 sm:h-9 sm:w-9 md:h-10 md:w-10" />
              <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">
                03 — Built for the Long Run
              </h3>
              <p className="text-sm text-white/60 sm:text-base">
                Designed to stay active for the community with transparent
                operations and public tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-20 py-8 sm:py-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center sm:mb-10 md:mb-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              HOW IT WORKS
            </h2>
            <p className="mt-1 text-sm text-white/60 sm:mt-2 sm:text-base">
              Simple. Transparent. Community Powered.
            </p>
          </div>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
            <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-5 backdrop-blur-sm sm:p-6">
              <div className="mb-3 text-3xl font-black text-amber-500/30 sm:mb-4 sm:text-4xl">
                01
              </div>
              <Coins className="mb-2 h-7 w-7 text-amber-400 sm:h-8 sm:w-8" />
              <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">
                Trade $DID
              </h3>
              <p className="text-sm text-white/60 sm:text-base">
                Buy or trade $DID on Pump.fun using Solana.
              </p>
            </div>
            <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-5 backdrop-blur-sm sm:p-6">
              <div className="mb-3 text-3xl font-black text-amber-500/30 sm:mb-4 sm:text-4xl">
                02
              </div>
              <Zap className="mb-2 h-7 w-7 text-amber-400 sm:h-8 sm:w-8" />
              <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">
                Contributions Are Generated
              </h3>
              <p className="text-sm text-white/60 sm:text-base">
                A portion connected to ecosystem activity supports the charity
                initiative and donation pool.
              </p>
            </div>
            <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-5 backdrop-blur-sm sm:p-6">
              <div className="mb-3 text-3xl font-black text-amber-500/30 sm:mb-4 sm:text-4xl">
                03
              </div>
              <Heart className="mb-2 h-7 w-7 text-amber-400 sm:h-8 sm:w-8" />
              <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">
                Help Save Dogs
              </h3>
              <p className="text-sm text-white/60 sm:text-base">
                Funds are used to assist rescue groups, shelters, and treatment
                efforts for dogs fighting Parvo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECT SOL DONATIONS — Enhanced & More Attractive */}
      <section id="donate" className="scroll-mt-20 py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="sm:rounded-4xl relative overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-500/20 via-amber-600/10 to-pink-500/20 p-6 shadow-2xl shadow-amber-500/20 backdrop-blur-md sm:p-8 md:p-10">
            {/* Decorative glow effects */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-500/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-pink-500/20 blur-3xl" />

            <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:gap-10 md:text-left">
              {/* Large, prominent image */}
              <img
                src="image1.jpg"
                alt="Happy rescued dog"
                className="h-40 w-40 rounded-full border-4 border-amber-400 object-cover shadow-2xl shadow-amber-500/40 sm:h-48 sm:w-48 md:h-56 md:w-56 lg:h-64 lg:w-64"
              />

              <div className="flex-1">
                <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
                  DIRECT SOL DONATIONS
                </h2>
                <p className="mt-1 text-base font-semibold text-amber-300 sm:text-lg">
                  Support The Mission Directly
                </p>
                <p className="mt-3 text-base text-white/90 sm:text-lg">
                  100% of donated SOL is intended for dog treatment support,
                  rescue care, and wellness initiatives.
                </p>

                <div className="mt-5 rounded-xl bg-black/40 p-3 backdrop-blur-sm sm:mt-6 sm:p-4">
                  <CopyAddress
                    address={DONATION_ADDRESS}
                    label="Donation Wallet (SOL):"
                  />
                </div>

                <p className="mt-3 text-sm text-white/60">
                  🔗 All blockchain transactions are public and verifiable
                  on-chain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* TOKEN INFO */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center text-2xl font-bold text-white sm:mb-8 sm:text-3xl md:text-4xl">
            TOKEN INFO
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {[
              { label: 'Total Supply', value: '1,000,000,000' },
              { label: 'Community Focused', value: '✓' },
              { label: 'Charity Driven', value: '✓' },
              { label: '0% Team Allocation', value: '✓' },
              { label: 'Transparent Structure', value: '✓' },
              { label: 'Burned Liquidity', value: '✓' },
              { label: 'Long-Term Stability', value: '✓' },
              { label: 'Fixed Supply', value: '✓' },
              { label: 'No Additional Minting', value: '✓' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur-sm sm:p-4"
              >
                <div className="text-sm font-bold text-white sm:text-base">
                  {item.value}
                </div>
                <div className="text-xs text-white/60 sm:text-sm">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE STORY + WHY DOPAMINE */}
      <section id="story" className="scroll-mt-20 py-8 sm:py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:p-6">
              <h3 className="mb-2 text-xl font-bold text-white sm:text-2xl">
                THE STORY
              </h3>
              <p className="mb-3 text-sm italic text-amber-300">
                The Meaning Behind DID
              </p>
              <p className="text-sm text-white/70 sm:text-base">
                Dopamine in Dog was created from one idea:
              </p>
              <p className="mt-2 text-base font-semibold text-white">
                Healthy dogs live happier lives.
              </p>
              <p className="mt-2 text-sm text-white/70 sm:text-base">
                The project focuses on awareness, support, and community-driven
                action for dogs suffering from illnesses like Parvo. Every
                contribution helps bring treatment, care, and hope to animals
                that need it most.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:p-6">
              <h3 className="mb-2 text-xl font-bold text-white sm:text-2xl">
                WHY DOPAMINE?
              </h3>
              <p className="text-sm text-white/70 sm:text-base">
                Dopamine is associated with happiness, energy, and emotional
                well-being.
                <br />
                For dogs, a healthy and active life means stronger recovery,
                better resilience, and more joyful moments.
              </p>
              <p className="mt-3 text-sm font-semibold text-amber-300">
                $DID represents a movement built around positivity, care, and
                helping dogs fight through difficult conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ROADMAP – 4-Step Process */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center sm:mb-10 md:mb-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              How to join the mission
            </h2>
            <p className="mt-2 text-sm text-white/60 sm:text-base">
              Four simple steps – from wallet to trade
            </p>
          </div>

          <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Step 1 */}
            <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-5 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/10">
              <div className="mb-3 text-4xl font-black text-amber-500/40 sm:text-5xl">
                01
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-full bg-amber-500/20 p-1.5">
                  <svg
                    className="h-5 w-5 text-amber-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 9h6m-6 3h6m-6 3h6M3 9h6m-6 3h6m-6 3h6m6-6V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1h10a1 1 0 001-1v-4"
                    />
                  </svg>
                </span>
                <h3 className="text-lg font-bold text-white">
                  Get a Solana wallet
                </h3>
              </div>
              <p className="text-sm text-white/70">
                Download Phantom or Solflare. Create your wallet and save your
                seed phrase securely.
              </p>
            </div>

            {/* Step 2 */}
            <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-5 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/10">
              <div className="mb-3 text-4xl font-black text-amber-500/40 sm:text-5xl">
                02
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-full bg-amber-500/20 p-1.5">
                  <svg
                    className="h-5 w-5 text-amber-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </span>
                <h3 className="text-lg font-bold text-white">Fund with SOL</h3>
              </div>
              <p className="text-sm text-white/70">
                Buy SOL on any major exchange (Coinbase, Binance, Kraken) and
                send it to your wallet address.
              </p>
            </div>

            {/* Step 3 */}
            <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-5 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/10">
              <div className="mb-3 text-4xl font-black text-amber-500/40 sm:text-5xl">
                03
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-full bg-amber-500/20 p-1.5">
                  <svg
                    className="h-5 w-5 text-amber-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </span>
                <h3 className="text-lg font-bold text-white">Open pump.fun</h3>
              </div>
              <p className="text-sm text-white/70">
                Go to pump.fun and search for the official $DID contract
                address. Always verify the CA.
              </p>
            </div>

            {/* Step 4 */}
            <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-5 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/10">
              <div className="mb-3 text-4xl font-black text-amber-500/40 sm:text-5xl">
                04
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-full bg-amber-500/20 p-1.5">
                  <svg
                    className="h-5 w-5 text-amber-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </span>
                <h3 className="text-lg font-bold text-white">
                  Trade with purpose
                </h3>
              </div>
              <p className="text-sm text-white/70">
                Buy, hold, share – every trade routes fees to charity. That’s
                the whole mission.
              </p>
            </div>
          </div>

          {/* Optional small note */}
          <p className="mt-8 text-center text-xs text-white/40">
            Every step brings us closer to saving more dogs 🐕
          </p>
        </div>
      </section>
    </MainLayout>
  )
}

export default HomePage
