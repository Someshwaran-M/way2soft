import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Home,
  Search,
  FileText,
  ShieldCheck,
  Bell,
  CalendarCheck,
  CreditCard,
  Headphones,
  ClipboardList,
  KeyRound,
  Users,
  Building2,
  Smartphone,
} from 'lucide-react'

const benefits = [
  {
    icon: Search,
    title: 'Find Your Ideal Home',
    description:
      'Explore available properties and discover a home that matches your preferences and requirements.',
  },
  {
    icon: FileText,
    title: 'Simple Applications',
    description:
      'Manage rental applications and keep important property-related information organised.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Information',
    description:
      'Keep your personal details and important documents within a secure digital environment.',
  },
  {
    icon: Bell,
    title: 'Stay Updated',
    description:
      'Keep track of important updates, notifications, and communication throughout your rental journey.',
  },
  {
    icon: CalendarCheck,
    title: 'Manage Appointments',
    description:
      'Organise property viewings and stay informed about scheduled appointments.',
  },
  {
    icon: CreditCard,
    title: 'Payment Management',
    description:
      'Access rental payment information and keep track of your payment-related activities.',
  },
]

const journey = [
  {
    number: '01',
    icon: Search,
    title: 'Discover',
    description:
      'Browse available properties and explore options that suit your lifestyle and budget.',
  },
  {
    number: '02',
    icon: ClipboardList,
    title: 'Apply',
    description:
      'Submit your application and provide the required information through a connected platform.',
  },
  {
    number: '03',
    icon: Users,
    title: 'Connect',
    description:
      'Communicate with property agents and landlords throughout the application process.',
  },
  {
    number: '04',
    icon: KeyRound,
    title: 'Move In',
    description:
      'Stay informed about the next steps and manage your property-related activities.',
  },
]

const features = [
  'Property discovery and browsing',
  'Application status visibility',
  'Property viewing coordination',
  'Document management',
  'Communication updates',
  'Rental information access',
]

export default function Tenants() {
  return (
    <main className="overflow-hidden bg-white text-[#101B32]">

      {/* HERO SECTION */}
      <section className="relative bg-[#101B32] px-6 py-24 text-white lg:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
              <Home size={16} className="text-[#C8103E]" />
              Solutions for Tenants
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your Journey to a
              <span className="block text-[#C8103E]">
                Better Home.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Discover a simpler way to explore properties, manage rental
              applications, connect with property professionals, and stay
              informed throughout your rental journey.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/applications/rental-management"
                className="inline-flex items-center gap-2 rounded-lg bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A50D33]"
              >
                Explore Rental Management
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
                Connected Experience
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#C8103E]" />
                Simplified Processes
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-[#C8103E]/10 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-slate-400">Tenant Workspace</p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Your Property Journey
                  </h3>
                </div>
                <div className="rounded-xl bg-[#C8103E] p-3">
                  <Home size={23} className="text-white" />
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white p-5 text-[#101B32]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      Application Overview
                    </p>
                    <h4 className="mt-1 text-lg font-bold">
                      Property Application
                    </h4>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Example
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  {[
                    ['Property Discovery', 'Completed', '100%'],
                    ['Application Submission', 'In Progress', '65%'],
                    ['Property Confirmation', 'Upcoming', '25%'],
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
                  <CalendarCheck className="text-[#C8103E]" size={22} />
                  <p className="mt-3 text-sm text-slate-400">
                    Viewings
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">
                    Appointments
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <FileText className="text-[#C8103E]" size={22} />
                  <p className="mt-3 text-sm text-slate-400">
                    Documents
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">
                    Organised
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
            A Better Rental Experience
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Everything You Need for a
            <span className="text-[#C8103E]"> Smoother Rental Journey.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Finding and managing a home involves multiple steps and
            interactions. Way 2 Soft aims to bring these activities into
            one connected digital experience, helping tenants stay organised
            and informed.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#F8F9FB] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Tenant Benefits
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              A Connected Experience, Built Around You.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Explore features designed to make property discovery and rental
              management more convenient.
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
              Four Steps Towards Your New Home.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              A straightforward journey from discovering a property to
              preparing for your move.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {journey.map((step, index) => {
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

                  {index !== journey.length - 1 && (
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

      {/* FEATURES LIST */}
      <section className="bg-[#101B32] px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Designed for Tenants
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              More Clarity.
              <span className="block text-[#C8103E]">
                Less Complexity.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Keep your property-related activities organised through a
              connected experience that brings essential information and
              communication together.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#C8103E]"
                  />
                  <span className="text-sm text-slate-200">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 sm:p-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E]">
              <Smartphone size={32} />
            </div>

            <h3 className="mt-8 text-2xl font-bold">
              Your Property Journey, Connected.
            </h3>

            <p className="mt-4 leading-8 text-slate-300">
              Access your property-related information and stay connected
              with the people involved in your rental journey.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Building2,
                  title: 'Property Information',
                  description: 'Keep important property details accessible.',
                },
                {
                  icon: Bell,
                  title: 'Important Updates',
                  description: 'Stay informed about relevant activities.',
                },
                {
                  icon: Headphones,
                  title: 'Communication',
                  description: 'Stay connected with property professionals.',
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
            Ready to Discover a Better Way to Rent?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/85">
            Explore the Way 2 Soft platform and discover a more connected
            approach to your property journey.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/platform/how-it-works"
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