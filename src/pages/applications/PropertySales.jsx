import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Home,
  Users,
  FileText,
  ShieldCheck,
  Bell,
  CalendarCheck,
  BarChart3,
  ClipboardList,
  Handshake,
  CheckCircle2,
  Search,
  MessageSquare,
  Wallet,
  KeyRound,
  TrendingUp,
  MapPin,
  BadgeCheck,
  BriefcaseBusiness,
} from 'lucide-react'

const features = [
  {
    icon: Building2,
    title: 'Property Listing Management',
    description:
      'Create and organise property listings with relevant details, images, specifications, and availability information.',
  },
  {
    icon: Search,
    title: 'Property Discovery',
    description:
      'Explore properties using relevant search criteria and discover opportunities that match buyer requirements.',
  },
  {
    icon: Users,
    title: 'Buyer & Seller Management',
    description:
      'Coordinate communication and maintain organised information for buyers, sellers, and property professionals.',
  },
  {
    icon: CalendarCheck,
    title: 'Property Viewings',
    description:
      'Coordinate property visits, schedule appointments, and keep track of viewing activities.',
  },
  {
    icon: FileText,
    title: 'Document Management',
    description:
      'Organise property documents and maintain important records throughout the sales process.',
  },
  {
    icon: BarChart3,
    title: 'Sales Activity Overview',
    description:
      'Maintain visibility into property enquiries, sales opportunities, and ongoing transactions.',
  },
]

const salesJourney = [
  {
    number: '01',
    icon: Home,
    title: 'List Your Property',
    description:
      'Add property details, photographs, specifications, location, and asking price.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Discover Opportunities',
    description:
      'Buyers explore available properties and identify suitable opportunities.',
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Connect & Negotiate',
    description:
      'Buyers, sellers, and agents communicate and coordinate the sales process.',
  },
  {
    number: '04',
    icon: KeyRound,
    title: 'Complete the Sale',
    description:
      'Coordinate documentation and track the progress of the property transaction.',
  },
]

const capabilities = [
  'Residential property listings',
  'Commercial property listings',
  'Property search and discovery',
  'Buyer and seller coordination',
  'Property viewing management',
  'Sales enquiry tracking',
  'Property document organisation',
  'Transaction progress tracking',
]

const stakeholders = [
  {
    icon: Home,
    title: 'Property Buyers',
    description:
      'Discover properties, explore available options, and connect with property professionals.',
    link: '/solutions/tenants',
    action: 'Explore User Solutions',
  },
  {
    icon: Building2,
    title: 'Property Owners',
    description:
      'Present properties, manage enquiries, and coordinate with interested buyers.',
    link: '/solutions/landlords',
    action: 'Explore Landlord Solutions',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Property Agents',
    description:
      'Manage property listings, coordinate clients, and organise sales-related activities.',
    link: '/solutions/agents',
    action: 'Explore Agent Solutions',
  },
]

export default function PropertySales() {
  return (
    <main className="overflow-hidden bg-white text-[#101B32]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 text-white lg:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
              <Building2 size={16} className="text-[#C8103E]" />
              Property Sales Application
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Discover Properties.
              <span className="block text-[#C8103E]">
                Make Your Next Move.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Connect buyers, sellers, and property agents through a
              streamlined property sales experience. Discover opportunities,
              manage enquiries, coordinate viewings, and organise property
              transactions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/solutions/agents"
                className="inline-flex items-center gap-2 rounded-lg bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A50D33]"
              >
                Explore Agent Solutions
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
                Connected Property Sales
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#C8103E]" />
                Organised Transactions
              </span>
            </div>
          </div>

          {/* DASHBOARD VISUAL */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-[#C8103E]/10 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-slate-400">
                    Property Sales Workspace
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Sales Overview
                  </h3>
                </div>

                <div className="rounded-xl bg-[#C8103E] p-3">
                  <Building2 size={23} />
                </div>
              </div>

              {/* Overview cards */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-5 text-[#101B32]">
                  <Home size={22} className="text-[#C8103E]" />
                  <p className="mt-5 text-sm text-slate-500">
                    Property Portfolio
                  </p>
                  <p className="mt-1 text-xl font-bold">
                    Listings
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5 text-[#101B32]">
                  <Users size={22} className="text-[#C8103E]" />
                  <p className="mt-5 text-sm text-slate-500">
                    Buyer Enquiries
                  </p>
                  <p className="mt-1 text-xl font-bold">
                    Interested Buyers
                  </p>
                </div>
              </div>

              {/* Sales activity */}
              <div className="mt-5 rounded-2xl bg-white p-5 text-[#101B32]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      Sales Activities
                    </p>
                    <h4 className="mt-1 text-lg font-bold">
                      Transaction Overview
                    </h4>
                  </div>

                  <TrendingUp size={24} className="text-[#C8103E]" />
                </div>

                <div className="mt-6 space-y-5">
                  {[
                    ['Property Listings', 'Available', '90%'],
                    ['Buyer Enquiries', 'Ongoing', '70%'],
                    ['Sales Transactions', 'In Progress', '45%'],
                  ].map((item) => (
                    <div key={item[0]}>
                      <div className="mb-2 flex justify-between gap-3 text-sm">
                        <span className="font-semibold">{item[0]}</span>
                        <span className="text-slate-500">{item[1]}</span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#C8103E]"
                          style={{ width: item[2] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick actions */}
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <CalendarCheck size={22} className="text-[#C8103E]" />
                  <p className="mt-3 text-sm text-slate-400">
                    Scheduling
                  </p>
                  <p className="mt-1 font-bold text-white">
                    Property Viewings
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <FileText size={22} className="text-[#C8103E]" />
                  <p className="mt-3 text-sm text-slate-400">
                    Documentation
                  </p>
                  <p className="mt-1 font-bold text-white">
                    Sales Records
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-400">
                Illustrative dashboard concept — not a live application screen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
            Connected Property Sales
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Bringing Every Property
            <span className="text-[#C8103E]">
              {' '}Transaction Together.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Property sales involve multiple stages, from listing and
            discovery to enquiries, negotiations, and documentation.
            Way 2 Soft aims to connect these activities in one organised
            digital environment.
          </p>
        </div>
      </section>

      {/* PROPERTY TYPES */}
      <section className="bg-[#F8F9FB] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Property Categories
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Explore Different Property Opportunities.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Organise and explore property opportunities across different
              real estate categories.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Home,
                title: 'Residential Properties',
                description:
                  'Explore houses, apartments, villas, and other residential property opportunities.',
              },
              {
                icon: Building2,
                title: 'Commercial Properties',
                description:
                  'Discover office spaces, retail units, business premises, and commercial buildings.',
              },
              {
                icon: MapPin,
                title: 'Land & Plots',
                description:
                  'Explore available land and plots for residential or commercial purposes.',
              },
            ].map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E] transition group-hover:bg-[#C8103E] group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Key Capabilities
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Everything Connected to Property Sales.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore capabilities designed to support the property sales
              journey.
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

      {/* SALES JOURNEY */}
      <section className="bg-[#101B32] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Property Sales Journey
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              From First Listing to Successful Sale.
            </h2>

            <p className="mt-5 leading-7 text-slate-300">
              A connected workflow that supports the different stages
              of a property transaction.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {salesJourney.map((step, index) => {
              const Icon = step.icon

              return (
                <div key={step.number} className="relative">
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-2 hover:bg-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-4xl font-extrabold text-white/20">
                        {step.number}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8103E] text-white">
                        <Icon size={23} />
                      </div>
                    </div>

                    <h3 className="mt-7 text-xl font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-300">
                      {step.description}
                    </p>
                  </div>

                  {index !== salesJourney.length - 1 && (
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

      {/* STAKEHOLDERS */}
      <section className="bg-[#F8F9FB] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Connected Ecosystem
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Bringing Buyers, Sellers & Agents Together.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              A connected environment that supports the people involved
              in property sales.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {stakeholders.map((person) => {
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

      {/* SALES CAPABILITIES */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Sales Management
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Better Visibility.
              <span className="block text-[#C8103E]">
                Smarter Coordination.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Bring property listings, buyer enquiries, communication,
              and transaction information together to support a more
              organised sales journey.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {capabilities.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#C8103E]"
                  />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#F8F9FB] p-8 sm:p-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E] text-white">
              <Handshake size={32} />
            </div>

            <h3 className="mt-8 text-2xl font-bold">
              One Connected Sales Environment.
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              Keep property information, buyer interactions, and sales
              activities organised throughout the transaction lifecycle.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Search,
                  title: 'Property Discovery',
                  description: 'Explore available property opportunities.',
                },
                {
                  icon: MessageSquare,
                  title: 'Buyer Communication',
                  description: 'Coordinate enquiries and conversations.',
                },
                {
                  icon: BadgeCheck,
                  title: 'Transaction Coordination',
                  description: 'Keep track of sales-related activities.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Document Organisation',
                  description: 'Maintain essential property records.',
                },
              ].map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="rounded-lg bg-[#C8103E]/10 p-3 text-[#C8103E]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="mt-1 text-sm text-slate-500">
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

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#C8103E] px-8 py-16 text-center text-white sm:px-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Make Your Next Property Move with Confidence.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/85">
            Discover a connected approach to property sales with Way 2 Soft.
            Bring buyers, sellers, and agents together through one property
            ecosystem.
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