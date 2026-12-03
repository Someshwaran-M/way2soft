import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Gavel,
  Building2,
  Users,
  ShieldCheck,
  Clock,
  Bell,
  FileText,
  CheckCircle2,
  Search,
  TrendingUp,
  Handshake,
  Wallet,
  Eye,
  CalendarCheck,
  BadgeCheck,
  ClipboardList,
  Timer,
  Scale,
} from 'lucide-react'

const features = [
  {
    icon: Gavel,
    title: 'Online Property Bidding',
    description:
      'Participate in property bidding through a structured digital environment with clear auction information.',
  },
  {
    icon: Eye,
    title: 'Live Bid Visibility',
    description:
      'View available bidding information and follow auction activity as it progresses.',
  },
  {
    icon: Bell,
    title: 'Bid Notifications',
    description:
      'Stay informed about important bidding updates, auction announcements, and relevant activity.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Process',
    description:
      'Support a clear bidding process with organised information and visible auction terms.',
  },
  {
    icon: Clock,
    title: 'Auction Timelines',
    description:
      'Keep track of auction schedules, opening times, closing times, and important deadlines.',
  },
  {
    icon: FileText,
    title: 'Digital Records',
    description:
      'Keep bidding-related information, property details, and relevant documents organised.',
  },
]

const biddingSteps = [
  {
    number: '01',
    icon: Search,
    title: 'Discover Properties',
    description:
      'Explore available properties and review their descriptions, images, and auction details.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Review Auction Details',
    description:
      'Understand the property information, bidding conditions, requirements, and auction schedule.',
  },
  {
    number: '03',
    icon: Gavel,
    title: 'Place Your Bid',
    description:
      'Submit your bid according to the auction rules and applicable bidding conditions.',
  },
  {
    number: '04',
    icon: BadgeCheck,
    title: 'Track the Outcome',
    description:
      'Follow the auction result and any next steps communicated through the platform.',
  },
]

const benefits = [
  'Centralised property auction information',
  'Clear bidding conditions and timelines',
  'Organised bid activity',
  'Auction notifications and updates',
  'Property information and documentation',
  'Structured auction workflows',
]

const participants = [
  {
    icon: Users,
    title: 'Buyers & Bidders',
    description:
      'Discover auction properties, review bidding information, and participate in available opportunities.',
    link: '/solutions/tenants',
    action: 'Explore User Solutions',
  },
  {
    icon: Building2,
    title: 'Property Owners',
    description:
      'Present properties for auction and coordinate with the relevant property professionals.',
    link: '/solutions/landlords',
    action: 'Explore Landlord Solutions',
  },
  {
    icon: Gavel,
    title: 'Property Agents',
    description:
      'Coordinate auction listings, property information, enquiries, and bidding-related activities.',
    link: '/solutions/agents',
    action: 'Explore Agent Solutions',
  },
]

export default function Bidding() {
  return (
    <main className="overflow-hidden bg-white text-[#101B32]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 text-white lg:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
              <Gavel size={16} className="text-[#C8103E]" />
              Property Bidding Application
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              A Smarter Way to
              <span className="block text-[#C8103E]">
                Bid on Properties.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Discover property auction opportunities, review bidding
              information, participate in structured auctions, and follow
              bidding activity through a connected digital experience.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/applications/property-sales"
                className="inline-flex items-center gap-2 rounded-lg bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A50D33]"
              >
                Explore Property Sales
                <ArrowUpRight size={18} />
              </Link>

              <Link
                to="/platform/how-it-works"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                How It Works
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#C8103E]" />
                Structured Bidding
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#C8103E]" />
                Connected Experience
              </span>
            </div>
          </div>

          {/* BIDDING DASHBOARD VISUAL */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-[#C8103E]/10 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl sm:p-7">

              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-slate-400">
                    Auction Workspace
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Property Bidding
                  </h3>
                </div>

                <div className="rounded-xl bg-[#C8103E] p-3">
                  <Gavel size={23} />
                </div>
              </div>

              {/* AUCTION PROPERTY CARD */}
              <div className="mt-6 overflow-hidden rounded-2xl bg-white text-[#101B32]">
                <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300">
                  <Building2 size={65} className="text-slate-500" />

                  <span className="absolute left-4 top-4 rounded-full bg-[#C8103E] px-3 py-1 text-xs font-semibold text-white">
                    Auction Preview
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-500">
                        Featured Property
                      </p>
                      <h4 className="mt-1 text-lg font-bold">
                        Residential Property
                      </h4>
                    </div>

                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      Example
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Auction Status
                      </p>
                      <p className="mt-1 font-bold">Upcoming</p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Auction Schedule
                      </p>
                      <p className="mt-1 font-bold">View Details</p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl bg-[#F8F9FB] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">
                        Auction Information
                      </span>
                      <CalendarCheck
                        size={20}
                        className="text-[#C8103E]"
                      />
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Review the auction conditions, property information,
                      and bidding schedule before participating.
                    </p>
                  </div>
                </div>
              </div>

              {/* AUCTION ACTIVITY */}
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <TrendingUp size={22} className="text-[#C8103E]" />
                  <p className="mt-3 text-sm text-slate-400">
                    Bid Activity
                  </p>
                  <p className="mt-1 font-bold text-white">
                    Track Updates
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Timer size={22} className="text-[#C8103E]" />
                  <p className="mt-3 text-sm text-slate-400">
                    Auction Schedule
                  </p>
                  <p className="mt-1 font-bold text-white">
                    Time Tracking
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-400">
                Illustrative auction dashboard concept — not a live auction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
            Digital Property Auctions
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Bringing Transparency to
            <span className="text-[#C8103E]">
              {' '}Property Bidding.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Property auctions require clear information, defined timelines,
            and organised participation. Way 2 Soft aims to bring these
            elements together through a connected digital bidding
            experience.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#F8F9FB] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Bidding Capabilities
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Everything Connected to Property Auctions.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore capabilities designed to support property auction
              activities and participant coordination.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E] transition group-hover:bg-[#C8103E] group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <span className="mt-7 block text-sm font-semibold text-[#C8103E]">
                    0{index + 1}
                  </span>

                  <h3 className="mt-2 text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* BIDDING PROCESS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              How Bidding Works
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Four Steps to Participate in an Auction.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Understand the key stages of a property bidding journey.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {biddingSteps.map((step, index) => {
              const Icon = step.icon

              return (
                <div key={step.number} className="relative">
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-2 hover:shadow-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-4xl font-extrabold text-slate-200">
                        {step.number}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E]">
                        <Icon size={23} />
                      </div>
                    </div>

                    <h3 className="mt-7 text-xl font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {step.description}
                    </p>
                  </div>

                  {index !== biddingSteps.length - 1 && (
                    <ArrowRight
                      size={22}
                      className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 text-[#C8103E] lg:block"
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#101B32] px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              A Connected Auction Experience
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Clear Information.
              <span className="block text-[#C8103E]">
                Organised Participation.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Bring auction information, property details, bidding activity,
              and participant communication together in one connected
              environment.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {benefits.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#C8103E]"
                  />
                  <span className="text-sm text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 sm:p-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E]">
              <Gavel size={32} />
            </div>

            <h3 className="mt-8 text-2xl font-bold">
              A Structured Bidding Environment.
            </h3>

            <p className="mt-4 leading-8 text-slate-300">
              Support a more organised auction journey with access to
              relevant information and clearly communicated processes.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Eye,
                  title: 'Auction Visibility',
                  description: 'Review relevant auction information.',
                },
                {
                  icon: Timer,
                  title: 'Time Management',
                  description: 'Keep track of auction deadlines.',
                },
                {
                  icon: Bell,
                  title: 'Activity Updates',
                  description: 'Stay informed about bidding activity.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Process Integrity',
                  description: 'Support clearly defined auction rules.',
                },
              ].map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="rounded-lg bg-[#C8103E]/20 p-3 text-[#C8103E]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="mt-1 text-sm text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PARTICIPANTS */}
      <section className="bg-[#F8F9FB] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Connected Participants
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Bringing Every Auction Participant Together.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              A connected environment that supports the people involved
              in property auctions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {participants.map((person) => {
              const Icon = person.icon

              return (
                <div
                  key={person.title}
                  className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {person.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {person.description}
                  </p>

                  <Link
                    to={person.link}
                    className="mt-7 inline-flex items-center gap-2 font-semibold text-[#C8103E] transition hover:gap-3"
                  >
                    {person.action}
                    <ArrowRight size={17} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#C8103E] px-8 py-16 text-center text-white sm:px-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Discover a More Connected Way to Bid.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/85">
            Explore the Way 2 Soft property ecosystem and discover a
            structured approach to property auctions and bidding.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/platform/overview"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 font-semibold text-[#C8103E] transition hover:bg-slate-100"
            >
              Explore the Platform
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/about/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/50 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}