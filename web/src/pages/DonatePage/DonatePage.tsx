// /home/jonah/charity/web/src/pages/DonatePage/DonatePage.tsx
import {
  Heart,
  Shield,
  Zap,
  TrendingUp,
  Users,
  Award,
  Rocket,
  Leaf,
  PawPrint,
  ExternalLink,
} from 'lucide-react'

import { CopyAddress } from 'src/components/CopyAddress'
import MainLayout from 'src/layouts/MainLayout'

const DONATION_ADDRESS = 'YOUR_SOLANA_ADDRESS_HERE' // Replace with your real SOL address

const DonatePage = () => {
  const impactImages = [
    {
      url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop',
      caption: 'Rescued puppy recovering',
    },
    {
      url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
      caption: 'Vaccination drive',
    },
    {
      url: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=400&h=300&fit=crop',
      caption: 'Happy & healthy',
    },
    {
      url: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop',
      caption: 'Zoomies after treatment',
    },
  ]

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-600 to-orange-500 py-12 text-white shadow-xl sm:rounded-3xl sm:py-14 md:py-16">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Rocket className="mx-auto mb-3 h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12" />
          <h1 className="text-3xl font-black sm:text-4xl md:text-5xl lg:text-6xl">
            Donate to Save Dogs
          </h1>
          <p className="mt-3 text-lg font-medium sm:mt-4 sm:text-xl">
            Turn your Solana gains into real impact. <br />
            <span className="text-amber-200">#SolanaDegensHealDogs</span>
          </p>
        </div>
      </section>

      {/* Emotional hook + degen messaging */}
      <section className="mx-auto mt-8 max-w-4xl px-4 sm:mt-10 sm:px-6 md:mt-12 lg:px-8">
        <div className="rounded-2xl bg-white p-5 shadow-md sm:p-6">
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
            <PawPrint className="h-14 w-14 text-amber-500 sm:h-16 sm:w-16" />
            <div>
              <h2 className="text-xl font-bold text-amber-800 sm:text-2xl">
                As a true Solana degen chasing those alpha plays and moonshots…
              </h2>
              <p className="mt-2 text-sm text-gray-700 sm:text-base">
                Imagine turning your gains into real impact — supporting{' '}
                <strong>$DID (Dopamine in Dog)</strong>, the only charity
                organization built on Solana! While you’re flipping memecoins,
                parvovirus is silently killing thousands of dogs every year.
              </p>
              <p className="mt-2 text-sm text-gray-700 sm:text-base">
                $DID channels your SOL donations straight into life‑saving
                vaccines, treatments, and rescue efforts for our furry friends.{' '}
                <strong>No middlemen</strong>, just pure on‑chain transparency
                and dopamine hits from doing good.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why donate? cards */}
      <section className="mx-auto mt-10 max-w-6xl px-4 sm:mt-12 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-amber-800 sm:text-3xl">
          Your donation helps fight this deadly virus head‑on
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          <div className="rounded-xl bg-white p-4 text-center shadow sm:p-5">
            <Heart className="mx-auto h-8 w-8 text-red-500 sm:h-9 sm:w-9 md:h-10 md:w-10" />
            <h3 className="mt-2 text-base font-bold sm:text-lg">
              Life‑Saving Care
            </h3>
            <p className="text-sm text-gray-600">
              Hospitalization, fluids, antibiotics for Parvo dogs.
            </p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center shadow sm:p-5">
            <Shield className="mx-auto h-8 w-8 text-green-500 sm:h-9 sm:w-9 md:h-10 md:w-10" />
            <h3 className="mt-2 text-base font-bold sm:text-lg">
              Vaccination Drives
            </h3>
            <p className="text-sm text-gray-600">
              Prevent Parvo before it strikes.
            </p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center shadow sm:p-5">
            <Zap className="mx-auto h-8 w-8 text-amber-500 sm:h-9 sm:w-9 md:h-10 md:w-10" />
            <h3 className="mt-2 text-base font-bold sm:text-lg">
              Dopamine Boost
            </h3>
            <p className="text-sm text-gray-600">
              Supplements for rescued dogs' happiness & immunity.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Gallery - 4 images */}
      <section className="mx-auto mt-10 max-w-6xl px-4 sm:mt-12 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-amber-800 sm:text-3xl">
          Real impact. Real tails wagging.
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {impactImages.map((img, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-xl shadow-md transition hover:scale-105"
            >
              <img
                src={img.url}
                alt={img.caption}
                className="h-40 w-full object-cover sm:h-44 md:h-48"
              />
              <div className="bg-white p-2 text-center text-xs font-medium text-gray-700 sm:text-sm">
                {img.caption}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The degen call */}
      <section className="mx-auto mt-10 max-w-4xl px-4 sm:mt-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 p-5 shadow-md sm:p-6">
          <div className="flex flex-col gap-3 sm:gap-4">
            <TrendingUp className="h-8 w-8 text-purple-600 sm:h-9 sm:w-9 md:h-10 md:w-10" />
            <p className="text-sm text-gray-800 sm:text-base">
              <strong>Don’t just ape into rugs — ape into purpose.</strong> Send
              SOL to support $DID today and level up your legacy. $DID isn’t
              just charity — it’s purpose‑built on the fastest chain in crypto,
              created by degens for degens who want their SOL to matter beyond
              the next pump.
            </p>
            <p className="text-sm text-gray-800 sm:text-base">
              Don’t just trade for yourself. Build legacy. Fight parvovirus with
              us. Send your SOL today, join the $DID community, and watch your
              impact moon while you keep flipping the charts.
            </p>
            <div className="mt-1 flex items-center gap-2 text-amber-700">
              <Users className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-sm font-bold sm:text-base">
                Solana degens heal dogs. Real ones support $DID.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Donation box */}
      <section className="mx-auto mt-10 max-w-2xl px-4 pb-12 sm:mt-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="rounded-2xl bg-white p-5 shadow-lg sm:p-6">
          <h3 className="text-center text-xl font-bold text-amber-700 sm:text-2xl">
            Send SOL to support $DID
          </h3>
          <div className="mt-3 sm:mt-4">
            <CopyAddress
              address={DONATION_ADDRESS}
              label="Donation Address (Solana):"
            />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Leaf className="h-3 w-3" />
              100% on‑chain
            </span>
            <span className="flex items-center gap-1">
              <Award className="h-3 w-3" />
              No middlemen
            </span>
            <span className="flex items-center gap-1">
              <ExternalLink className="h-3 w-3" />
              Transparent
            </span>
          </div>
          <p className="mt-3 text-center text-xs text-gray-500 sm:text-sm">
            After sending, your donation directly funds Parvo treatment,
            vaccines, and dopamine‑enhancing care.
          </p>
        </div>
      </section>
    </MainLayout>
  )
}

export default DonatePage
