// /home/jonah/charity/web/src/pages/AboutPage/AboutPage.tsx
import {
  Heart,
  Shield,
  Target,
  Users,
  Award,
  Globe,
  Clock,
  CheckCircle,
  PawPrint,
  Sparkles,
  BookOpen,
  TrendingUp,
  Rocket,
} from 'lucide-react'

import MainLayout from 'src/layouts/MainLayout'

const AboutPage = () => {
  const teamMembers = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Veterinary Director',
      desc: '15+ years treating Parvo survivors',
      image:
        'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop',
    },
    {
      name: 'Alex Rivera',
      role: 'Blockchain Lead',
      desc: 'Solana ecosystem veteran',
      image:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop',
    },
    {
      name: 'Maria Santos',
      role: 'Rescue Coordinator',
      desc: '500+ dogs rehabilitated',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop',
    },
  ]

  const milestones = [
    {
      year: '2024 Q1',
      title: 'Token Launch',
      desc: '$DiD launched on Solana',
      icon: Rocket,
    },
    {
      year: '2024 Q2',
      title: 'First Grants',
      desc: '$50K to Parvo treatment',
      icon: Heart,
    },
    {
      year: '2024 Q3',
      title: 'DAO Formation',
      desc: 'Community voting live',
      icon: Users,
    },
    {
      year: '2025',
      title: 'Global Expansion',
      desc: 'International rescues',
      icon: Globe,
    },
  ]

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-600 to-orange-500 py-12 text-white shadow-xl sm:rounded-3xl sm:py-16 md:py-20">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <PawPrint className="mx-auto mb-3 h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14" />
          <h1 className="text-4xl font-black sm:text-5xl md:text-6xl lg:text-7xl">
            About Us
          </h1>
          <p className="mt-3 text-lg sm:mt-4 sm:text-xl">
            Where crypto meets compassion — saving dogs, one block at a time.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="mx-auto mt-8 max-w-4xl px-4 sm:mt-10 sm:px-6 md:mt-12 lg:px-8">
        <div className="rounded-2xl border border-amber-200/30 bg-gradient-to-br from-white to-amber-50 p-6 shadow-xl sm:p-8">
          <div className="flex flex-col items-center text-center">
            <Target className="h-10 w-10 text-amber-600 sm:h-12 sm:w-12" />
            <h2 className="mt-3 text-2xl font-bold text-amber-800 sm:mt-4 sm:text-3xl">
              Our Mission
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-700 sm:mt-4 sm:text-lg">
              To eliminate parvovirus deaths in dogs worldwide by leveraging
              Solana's speed and transparency. Every trade, every donation
              directly funds life-saving treatment, vaccines, and recovery
              programs.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-6 sm:gap-4">
              <div className="flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1.5 sm:px-4 sm:py-2">
                <CheckCircle className="h-4 w-4 text-amber-600 sm:h-5 sm:w-5" />
                <span className="text-xs font-medium sm:text-sm">
                  100% On-Chain
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1.5 sm:px-4 sm:py-2">
                <Shield className="h-4 w-4 text-amber-600 sm:h-5 sm:w-5" />
                <span className="text-xs font-medium sm:text-sm">
                  No Middlemen
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1.5 sm:px-4 sm:py-2">
                <TrendingUp className="h-4 w-4 text-amber-600 sm:h-5 sm:w-5" />
                <span className="text-xs font-medium sm:text-sm">
                  Community Driven
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem & Solution */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:mt-14 sm:px-6 md:mt-16 lg:px-8">
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-red-200/30 bg-gradient-to-br from-red-50 to-white p-5 shadow-lg sm:p-6">
            <Heart className="mb-3 h-8 w-8 text-red-500 sm:h-9 sm:w-9 md:h-10 md:w-10" />
            <h3 className="text-xl font-bold text-gray-800 sm:text-2xl">
              The Problem
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
              Parvovirus kills over 200,000 dogs annually. Many die because
              shelters lack funding for expensive hospitalization and treatment.
              Traditional charity has high overhead, slow distribution, and lack
              of transparency.
            </p>
          </div>
          <div className="rounded-2xl border border-green-200/30 bg-gradient-to-br from-green-50 to-white p-5 shadow-lg sm:p-6">
            <Sparkles className="mb-3 h-8 w-8 text-green-500 sm:h-9 sm:w-9 md:h-10 md:w-10" />
            <h3 className="text-xl font-bold text-gray-800 sm:text-2xl">
              The Solution
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
              $DiD uses Solana's blazing-fast, low-cost blockchain to create a
              transparent charity engine. 5% of trading fees auto‑contribute to
              rescue funds. Community votes on grants. Every SOL is traceable.
            </p>
          </div>
        </div>
      </section>

      {/* How We're Different */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:mt-14 sm:px-6 md:mt-16 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-amber-800 sm:text-3xl">
          Why Choose $DiD?
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {[
            {
              icon: Shield,
              title: 'Radical Transparency',
              desc: 'All wallets, all transactions public on Solana explorer.',
            },
            {
              icon: Clock,
              title: 'Instant Settlements',
              desc: 'Funds reach rescuers in minutes, not months.',
            },
            {
              icon: Users,
              title: 'Community Governance',
              desc: 'Token holders vote on every grant.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white p-5 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl sm:p-6"
            >
              <item.icon className="h-8 w-8 text-amber-500 sm:h-9 sm:w-9 md:h-10 md:w-10" />
              <h3 className="mt-2 text-lg font-bold text-gray-800 sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-gray-600 sm:text-base">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:mt-14 sm:px-6 md:mt-16 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-amber-800 sm:text-3xl">
          Meet the Team
        </h2>
        <p className="mt-1 text-center text-sm text-gray-600 sm:mt-2 sm:text-base">
          Dedicated humans working for the dogs
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="group rounded-2xl bg-white p-5 text-center shadow-lg transition-all hover:shadow-xl sm:p-6"
            >
              <img
                src={member.image}
                alt={member.name}
                className="mx-auto h-24 w-24 rounded-full border-4 border-amber-300 object-cover transition-all group-hover:border-amber-500 sm:h-28 sm:w-28 md:h-32 md:w-32"
              />
              <h3 className="mt-3 text-lg font-bold text-gray-800 sm:mt-4 sm:text-xl">
                {member.name}
              </h3>
              <p className="text-sm font-semibold text-amber-600 sm:text-base">
                {member.role}
              </p>
              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                {member.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap / Milestones */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:mt-14 sm:px-6 md:mt-16 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-amber-800 sm:text-3xl">
          Our Journey
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-4 sm:gap-4">
          {milestones.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-gradient-to-br from-amber-50 to-white p-3 text-center shadow-md sm:p-4"
            >
              <item.icon className="mx-auto h-6 w-6 text-amber-500 sm:h-7 sm:w-7 md:h-8 md:w-8" />
              <div className="mt-1 text-xs font-bold text-amber-600 sm:text-sm">
                {item.year}
              </div>
              <div className="text-sm font-bold text-gray-800 sm:text-base">
                {item.title}
              </div>
              <div className="text-[11px] text-gray-500 sm:text-xs">
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:mt-14 sm:px-6 md:mt-16 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-amber-600 to-orange-500 p-6 text-white sm:p-8">
          <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4 sm:gap-6">
            <div>
              <div className="text-2xl font-black sm:text-3xl md:text-4xl">
                $150K+
              </div>
              <div className="text-xs opacity-90 sm:text-sm">
                Donations Raised
              </div>
            </div>
            <div>
              <div className="text-2xl font-black sm:text-3xl md:text-4xl">
                500+
              </div>
              <div className="text-xs opacity-90 sm:text-sm">Dogs Saved</div>
            </div>
            <div>
              <div className="text-2xl font-black sm:text-3xl md:text-4xl">
                15+
              </div>
              <div className="text-xs opacity-90 sm:text-sm">
                Partner Shelters
              </div>
            </div>
            <div>
              <div className="text-2xl font-black sm:text-3xl md:text-4xl">
                100%
              </div>
              <div className="text-xs opacity-90 sm:text-sm">
                On-Chain Transparency
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="mx-auto mt-12 max-w-3xl px-4 pb-16 sm:mt-14 sm:px-6 sm:pb-20 md:mt-16 lg:px-8">
        <div className="rounded-2xl border border-amber-200/50 bg-amber-50 p-6 text-center shadow-lg sm:p-8">
          <BookOpen className="mx-auto h-10 w-10 text-amber-600 sm:h-12 sm:w-12" />
          <h2 className="mt-3 text-xl font-bold text-amber-800 sm:mt-4 sm:text-2xl">
            Join the Movement
          </h2>
          <p className="mt-1 text-sm text-gray-700 sm:mt-2 sm:text-base">
            Whether you're a degen trader, a dog lover, or both — your support
            saves lives.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-6 sm:gap-4">
            <a
              href="/donate"
              className="rounded-full bg-amber-500 px-5 py-2 text-sm font-bold text-white transition-all hover:scale-105 hover:bg-amber-600 sm:px-6 sm:py-3 sm:text-base"
            >
              Donate SOL
            </a>
            <a
              href="https://pump.fun"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-amber-500 bg-white px-5 py-2 text-sm font-bold text-amber-600 transition-all hover:bg-amber-50 sm:px-6 sm:py-3 sm:text-base"
            >
              Buy $DiD
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default AboutPage
