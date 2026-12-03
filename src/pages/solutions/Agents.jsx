import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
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
  Globe,
  KeyRound,
  Settings,
  Home,
} from 'lucide-react'

const benefits = [
  {
    icon: Building2,
    title: 'Property Portfolio',
    description:
      'Organise property listings and manage property-related information through one connected workspace.',
  },
  {
    icon: Users,
    title: 'Client Management',
    description:
      'Keep track of landlord and tenant relationships and manage client communication more efficiently.',
  },
  {
    icon: ClipboardList,
    title: 'Application Tracking',
    description:
      'Monitor rental applications and keep important application information organised.',
  },
  {
    icon: CalendarCheck,
    title: 'Viewing Coordination',
    description:
      'Coordinate property viewings, organise appointments, and stay updated on scheduled activities.',
  },
  {
    icon: FileText,
    title: 'Document Management',
    description:
      'Manage property documents and keep essential records accessible in one place.',
  },
  {
    icon: BarChart3,
    title: 'Business Overview',
    description:
      'Get a clearer view of property activities, client interactions, and ongoing work.',
  },
]

const workflow = [
  {
    number: '01',
    icon: Building2,
    title: 'Register',
    description:
      'Create your agency profile and provide the required business information.',
  },
  {
    number: '02',
    icon: Home,
    title: 'Manage Listings',
    description:
      'Add property information and organise available property listings.',
  },
  {
    number: '03',
    icon: Users,
    title: 'Connect',
    description:
      'Connect with landlords and tenants and manage property enquiries.',
  },
  {
    number: '04',
    icon: Handshake,
    title: 'Complete Transactions',
    description:
      'Coordinate property-related activities and keep track of transaction progress.',
  },
]

const capabilities = [
  'Agency profile management',
  'Property listing management',
  'Landlord and tenant coordination',
  'Property enquiry management',
  'Viewing and appointment tracking',
  'Application and document management',
  'Property sales and rental workflows',
  'Business activity overview',
]

export default function Agent() {
  return (
    <main className="overflow-hidden bg-white text-[#101B32]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 text-white lg:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
              <BriefcaseBusiness size={16} className="text-[#C8103E]" />
              Solutions for Property Agents
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your Agency.
              <span className="block text-[#C8103E]">
                One Connected Platform.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Bring property listings, client relationships, enquiries,
              appointments, and property transactions together through one
              connected digital ecosystem.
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
                Connected Workflows
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#C8103E]" />
                Organised Operations
              </span>
            </div>
          </div>

          {/* AGENCY DASHBOARD VISUAL */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-[#C8103E]/10 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-slate-400">
                    Agency Workspace
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Business Overview
                  </h3>
                </div>

                <div className="rounded-xl bg-[#C8103E] p-3">
                  <BriefcaseBusiness size={23} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-5 text-[#101B32]">
                  <Building2 size={22} className="text-[#C8103E]" />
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
                    Client Relationships
                  </p>
                  <p className="mt-1 text-xl font-bold">
                    Contacts
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-white p-5 text-[#101B32]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      Agency Activities
                    </p>
                    <h4 className="mt-1 text-lg font-bold">
                      Workflow Overview
                    </h4>
                  </div>

                  <BarChart3 size={24} className="text-[#C8103E]" />
                </div>

                <div className="mt-6 space-y-5">
                  {[
                    ['Property Listings', 'Managed', '90%'],
                    ['Client Enquiries', 'Ongoing', '70%'],
                    ['Property Transactions', 'In Progress', '45%'],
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

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <CalendarCheck size={22} className="text-[#C8103E]" />
                  <p className="mt-3 text-sm text-slate-400">
                    Appointments
                  </p>
                  <p className="mt-1 font-bold text-white">
                    Viewings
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
            Built for Property Professionals
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Work Smarter.
            <span className="text-[#C8103E]">
              {' '}Connect Better.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Property agents coordinate multiple people, properties, and
            transactions. Way 2 Soft aims to bring these activities into one
            connected environment, helping agencies organise their work and
            maintain better visibility.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#F8F9FB] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Agent Benefits
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Everything Your Agency Needs to Stay Connected.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore capabilities designed to support property agents
              throughout their daily activities.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon

              return (
                <div
                  key={benefit.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E] transition group-hover:bg-[#C8103E] group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <span className="mt-7 block text-sm font-semibold text-[#C8103E]">
                    0{index + 1}
                  </span>

                  <h3 className="mt-2 text-xl font-bold">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              How It Works
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              From Agency Registration to Property Transactions.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              A connected workflow to help agencies manage property-related
              activities.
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

      {/* AGENCY CAPABILITIES */}
      <section className="bg-[#101B32] px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Agency Capabilities
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              One Platform.
              <span className="block text-[#C8103E]">
                Multiple Possibilities.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Bring your agency's property information, client interactions,
              and daily workflows together in one connected digital
              environment.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {capabilities.map((item) => (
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
              <Globe size={32} />
            </div>

            <h3 className="mt-8 text-2xl font-bold">
              Your Agency, Connected.
            </h3>

            <p className="mt-4 leading-8 text-slate-300">
              Create a more organised way to manage your agency's property
              activities and maintain communication with the people involved.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Search,
                  title: 'Property Discovery',
                  description: 'Organise and manage property listings.',
                },
                {
                  icon: MessageSquare,
                  title: 'Client Communication',
                  description: 'Stay connected with landlords and tenants.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Secure Information',
                  description: 'Keep important agency records organised.',
                },
                {
                  icon: Settings,
                  title: 'Workflow Management',
                  description: 'Keep track of ongoing agency activities.',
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
            Move Your Agency Forward with Way 2 Soft.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/85">
            Discover a connected approach to property management, client
            coordination, and property transactions.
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