import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Home,
  Building2,
  Users,
  FileText,
  ShieldCheck,
  Bell,
  CalendarCheck,
  CreditCard,
  ClipboardList,
  KeyRound,
  CheckCircle2,
  BarChart3,
  MessageSquare,
  Clock,
  Settings,
  Search,
  Handshake,
  Wallet,
  RefreshCw,
} from 'lucide-react'

const features = [
  {
    icon: Building2,
    title: 'Property Management',
    description:
      'Organise property listings, maintain property information, and manage rental-related activities.',
  },
  {
    icon: Users,
    title: 'Tenant Management',
    description:
      'Manage tenant information, communication, and important rental relationships.',
  },
  {
    icon: FileText,
    title: 'Digital Documentation',
    description:
      'Keep rental agreements, property documents, and essential records organised.',
  },
  {
    icon: CreditCard,
    title: 'Rental Payment Tracking',
    description:
      'Keep track of rental payment information and maintain a clear payment history.',
  },
  {
    icon: CalendarCheck,
    title: 'Maintenance & Scheduling',
    description:
      'Organise maintenance requests, appointments, and property-related schedules.',
  },
  {
    icon: Bell,
    title: 'Notifications & Updates',
    description:
      'Stay informed about important rental activities, updates, and reminders.',
  },
]

const workflow = [
  {
    number: '01',
    icon: Home,
    title: 'List Your Property',
    description:
      'Add property details, rental information, images, and availability.',
  },
  {
    number: '02',
    icon: Users,
    title: 'Connect with Tenants',
    description:
      'Receive enquiries, review applications, and connect with prospective tenants.',
  },
  {
    number: '03',
    icon: FileText,
    title: 'Manage Agreements',
    description:
      'Organise rental documentation and maintain important tenancy information.',
  },
  {
    number: '04',
    icon: RefreshCw,
    title: 'Manage the Tenancy',
    description:
      'Keep track of payments, maintenance, communication, and ongoing activities.',
  },
]

const managementAreas = [
  'Property listing and availability',
  'Tenant information management',
  'Rental application tracking',
  'Rental agreement management',
  'Payment information tracking',
  'Maintenance request coordination',
  'Property-related communication',
  'Rental activity overview',
]

const stakeholders = [
  {
    icon: Home,
    title: 'For Tenants',
    description:
      'A more organised way to explore rental properties, manage applications, and stay informed.',
    link: '/solutions/tenants',
    action: 'Explore Tenant Solutions',
  },
  {
    icon: Building2,
    title: 'For Landlords',
    description:
      'Manage properties, coordinate with tenants, and organise rental-related activities.',
    link: '/solutions/landlords',
    action: 'Explore Landlord Solutions',
  },
  {
    icon: BriefcaseIcon,
    title: 'For Agents',
    description:
      'Coordinate property listings, client enquiries, applications, and rental workflows.',
    link: '/solutions/agents',
    action: 'Explore Agent Solutions',
  },
]

function BriefcaseIcon({ size = 24, ...props }) {
  return <Building2 size={size} {...props} />
}

export default function RentalManagement() {
  return (
    <main className="overflow-hidden bg-white text-[#101B32]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 text-white lg:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
              <Home size={16} className="text-[#C8103E]" />
              Rental Management Application
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Simplify Every Step
              <span className="block text-[#C8103E]">
                of Rental Management.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Connect property owners, tenants, and agents through a unified
              rental management experience. Organise properties, applications,
              documentation, payments, and ongoing rental activities.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/solutions/landlords"
                className="inline-flex items-center gap-2 rounded-lg bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A50D33]"
              >
                Explore Solutions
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
                Connected Workflows
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#C8103E]" />
                Organised Management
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
                    Rental Workspace
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Management Overview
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
                    Properties
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5 text-[#101B32]">
                  <Users size={22} className="text-[#C8103E]" />
                  <p className="mt-5 text-sm text-slate-500">
                    Tenant Overview
                  </p>
                  <p className="mt-1 text-xl font-bold">
                    Tenants
                  </p>
                </div>
              </div>

              {/* Activity overview */}
              <div className="mt-5 rounded-2xl bg-white p-5 text-[#101B32]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      Rental Activities
                    </p>
                    <h4 className="mt-1 text-lg font-bold">
                      Workflow Overview
                    </h4>
                  </div>

                  <BarChart3 size={24} className="text-[#C8103E]" />
                </div>

                <div className="mt-6 space-y-5">
                  {[
                    ['Property Management', 'Organised', '90%'],
                    ['Tenant Applications', 'In Progress', '65%'],
                    ['Rental Documentation', 'Ongoing', '80%'],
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
                    Appointments
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <FileText size={22} className="text-[#C8103E]" />
                  <p className="mt-3 text-sm text-slate-400">
                    Documentation
                  </p>
                  <p className="mt-1 font-bold text-white">
                    Records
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
            Connected Rental Ecosystem
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            One Platform for
            <span className="text-[#C8103E]">
              {' '}Every Rental Relationship.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Rental management involves several people and processes. Way 2
            Soft aims to connect landlords, tenants, and property agents in
            one digital environment, helping everyone stay informed and
            organised throughout the rental lifecycle.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#F8F9FB] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Key Capabilities
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Everything You Need to Manage Rentals.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore the key areas of a connected rental management
              experience.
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

      {/* RENTAL LIFECYCLE */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Rental Lifecycle
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              From Property Listing to Ongoing Management.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              A connected process that supports the different stages of
              rental property management.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {workflow.map((step, index) => {
              const Icon = step.icon

              return (
                <div key={step.number} className="relative">
                  <div className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-2 hover:shadow-xl">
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

                  {index !== workflow.length - 1 && (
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

      {/* STAKEHOLDER SOLUTIONS */}
      <section className="bg-[#F8F9FB] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              One Connected Ecosystem
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Designed for Every Stakeholder.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Bring the key participants in the rental journey together
              through one connected platform.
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

      {/* MANAGEMENT AREAS */}
      <section className="bg-[#101B32] px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Complete Rental Management
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              More Visibility.
              <span className="block text-[#C8103E]">
                Better Coordination.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Bring essential rental activities together and create a more
              organised way for property owners, tenants, and agents to
              work together.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {managementAreas.map((item) => (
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
              <ClipboardList size={32} />
            </div>

            <h3 className="mt-8 text-2xl font-bold">
              A Connected Rental Workspace.
            </h3>

            <p className="mt-4 leading-8 text-slate-300">
              Keep rental information and communication organised across
              different stages of the property lifecycle.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Secure Information',
                  description: 'Keep essential records organised.',
                },
                {
                  icon: MessageSquare,
                  title: 'Connected Communication',
                  description: 'Stay in touch with relevant stakeholders.',
                },
                {
                  icon: Clock,
                  title: 'Activity Tracking',
                  description: 'Maintain visibility into ongoing activities.',
                },
                {
                  icon: Wallet,
                  title: 'Rental Information',
                  description: 'Keep payment-related details accessible.',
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

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#C8103E] px-8 py-16 text-center text-white sm:px-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Make Rental Management More Connected.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/85">
            Discover how Way 2 Soft brings tenants, landlords, and property
            agents together in one connected property ecosystem.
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