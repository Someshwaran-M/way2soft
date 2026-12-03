import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  Users,
  Target,
  Lightbulb,
  ShieldCheck,
  Network,
  Globe2,
  Layers3,
  CheckCircle2,
  BriefcaseBusiness,
} from 'lucide-react'

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We believe technology can create better ways to manage and experience property services.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust & Transparency',
    description:
      'We value clear communication, responsible technology, and transparent digital experiences.',
  },
  {
    icon: Users,
    title: 'People First',
    description:
      'We focus on connecting the needs of tenants, landlords, property owners, and agents.',
  },
  {
    icon: Network,
    title: 'Connected Ecosystem',
    description:
      'We bring property-related applications together through a connected digital approach.',
  },
]

const capabilities = [
  {
    number: '01',
    title: 'Rental Management',
    description:
      'A connected approach to organising rental activities and property management workflows.',
    icon: Building2,
    link: '/applications/rental-management',
  },
  {
    number: '02',
    title: 'Property Sales',
    description:
      'Digital experiences designed to support property sales and related activities.',
    icon: BriefcaseBusiness,
    link: '/applications/property-sales',
  },
  {
    number: '03',
    title: 'Property Bidding',
    description:
      'A structured digital experience for property bidding workflows.',
    icon: Layers3,
    link: '/applications/bidding',
  },
]

export default function Company() {
  return (
    <main className="min-h-screen bg-white text-[#101B32]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/80">
              <Building2 size={17} />
              About Way 2 Soft
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
              Connecting Property.
              <span className="block text-[#E54B6B]">
                Simplifying Possibilities.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
              Way 2 Soft is a property technology platform focused on
              connecting people, property services, and digital
              applications through a unified ecosystem.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/platform"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A80D34]"
              >
                Explore Our Platform <ArrowRight size={18} />
              </Link>

              <Link
                to="/about/contact"
                className="rounded-xl border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              A connected approach to
              <span className="text-[#C8103E]"> property technology.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Property management and transactions involve multiple
              people, processes, and services. Way 2 Soft aims to bring
              these experiences closer together through digital
              applications.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              Our platform is designed around the needs of tenants,
              landlords, property owners, and agents, creating a more
              connected way to explore property-related services.
            </p>

            <Link
              to="/platform"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#C8103E] transition hover:gap-4"
            >
              Discover the Platform <ArrowRight size={18} />
            </Link>
          </div>

          {/* VISUAL */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-[#C8103E]/5 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl bg-[#101B32] p-8 text-white md:p-10">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/50">
                    WAY 2 SOFT
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    Connected Ecosystem
                  </h3>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8103E]">
                  <Network size={28} />
                </div>
              </div>

              <div className="my-10 flex justify-center">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#E54B6B]/50 bg-[#C8103E]/20">
                  <Building2 size={48} className="text-[#F06A86]" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  ['Tenants', Users],
                  ['Landlords', Building2],
                  ['Agents', BriefcaseBusiness],
                  ['Applications', Layers3],
                ].map(([label, Icon]) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <Icon size={20} className="text-[#F06A86]" />
                    <span className="text-sm font-semibold">{label}</span>
                  </div>
                ))}
              </div>

              <p className="mt-7 text-center text-xs tracking-wider text-white/40">
                ONE CONNECTED PROPERTY ECOSYSTEM
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-gray-50 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Our Direction
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              What drives us forward
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-2">

            <div className="rounded-3xl bg-[#101B32] p-8 text-white md:p-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8103E]">
                <Target size={28} />
              </div>

              <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#F06A86]">
                Our Mission
              </p>

              <h3 className="mt-4 text-2xl font-bold md:text-3xl">
                Making property experiences more connected.
              </h3>

              <p className="mt-5 leading-8 text-white/60">
                To develop connected digital property applications
                that help simplify property-related processes and
                improve the experience for everyone involved.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-8 md:p-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#C8103E]">
                <Globe2 size={28} />
              </div>

              <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
                Our Vision
              </p>

              <h3 className="mt-4 text-2xl font-bold md:text-3xl">
                A smarter, more connected property ecosystem.
              </h3>

              <p className="mt-5 leading-8 text-gray-500">
                To contribute to a more accessible and connected
                property technology experience through practical
                digital solutions and innovation.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Our Values
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Principles behind our approach
            </h2>

            <p className="mt-5 leading-7 text-gray-500">
              The principles that shape how we think about property
              technology and digital experiences.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="group rounded-2xl border border-gray-200 p-7 transition duration-300 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#C8103E] transition group-hover:bg-[#C8103E] group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="bg-gray-50 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
                What We Offer
              </span>

              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Our Connected Applications
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-gray-500">
                Explore the applications that form part of the
                Way 2 Soft property technology ecosystem.
              </p>
            </div>

            <Link
              to="/platform"
              className="inline-flex items-center gap-2 font-bold text-[#C8103E]"
            >
              View Platform <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon

              return (
                <Link
                  key={item.number}
                  to={item.link}
                  className="group rounded-3xl border border-gray-200 bg-white p-8 transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-gray-200">
                      {item.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#C8103E] transition group-hover:bg-[#C8103E] group-hover:text-white">
                      <Icon size={24} />
                    </div>
                  </div>

                  <h3 className="mt-8 text-xl font-bold transition group-hover:text-[#C8103E]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {item.description}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-sm font-bold text-[#C8103E]">
                    Explore Application
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-2"
                    />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
                Our Approach
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                Technology with a
                <span className="text-[#C8103E]"> connected purpose.</span>
              </h2>

              <p className="mt-5 leading-8 text-gray-500">
                We approach property technology by looking at the
                complete journey — from discovering a property to
                managing rental activities and exploring property
                transactions.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  'Understand different property user needs',
                  'Create connected digital experiences',
                  'Organise property-related workflows',
                  'Build a foundation for future innovation',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-[#C8103E]"
                    />

                    <span className="text-sm font-medium text-[#101B32]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#101B32] p-8 text-white md:p-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8103E]">
                <Network size={28} />
              </div>

              <h3 className="mt-8 text-2xl font-bold md:text-3xl">
                One platform.
                <span className="block text-[#F06A86]">
                  Multiple possibilities.
                </span>
              </h3>

              <p className="mt-5 leading-8 text-white/60">
                Bringing property services into a connected digital
                environment creates opportunities for simpler
                interactions and more organised experiences.
              </p>

              <Link
                to="/platform/how-it-works"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#F06A86] transition hover:gap-4"
              >
                See How It Works <ArrowRight size={18} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#101B32] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E54B6B]">
            Connect With Us
          </span>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Let's shape better property experiences.
          </h2>

          <p className="mt-5 leading-7 text-white/60">
            Discover the Way 2 Soft platform and explore a connected
            approach to property technology.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/platform"
              className="rounded-xl bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A80D34]"
            >
              Explore Platform
            </Link>

            <Link
              to="/about/contact"
              className="rounded-xl border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}