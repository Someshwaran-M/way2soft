import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Users,
  Home,
  ShieldCheck,
  Handshake,
  Search,
  BarChart3,
  Globe,
  Workflow,
  CheckCircle2,
  Layers3,
  Zap,
  LockKeyhole,
  Building,
} from 'lucide-react'

const capabilities = [
  {
    icon: Users,
    number: '01',
    title: 'Tenant Onboarding',
    description:
      'Simplify tenant registration and onboarding with a structured digital experience designed to make getting started easier.',
  },
  {
    icon: Building2,
    number: '02',
    title: 'Tenancy Management',
    description:
      'Manage tenancy-related activities through a connected environment that supports better visibility and coordination.',
  },
  {
    icon: Search,
    number: '03',
    title: 'Rental Marketing',
    description:
      'Connect property marketing and rental opportunities through a streamlined digital property ecosystem.',
  },
  {
    icon: Home,
    number: '04',
    title: 'Property Sales',
    description:
      'Bring property sales activities into one organised digital experience for property professionals and customers.',
  },
  {
    icon: Handshake,
    number: '05',
    title: 'Secure Bidding',
    description:
      'Support structured property bidding experiences with a focus on transparency and secure digital interactions.',
  },
  {
    icon: ShieldCheck,
    number: '06',
    title: 'Connected Security',
    description:
      'Build confidence across property interactions with security-conscious platform experiences.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Connect',
    description:
      'Bring tenants, landlords and property agents into one connected property environment.',
    icon: Globe,
  },
  {
    number: '02',
    title: 'Manage',
    description:
      'Organise property, tenancy and rental-related activities through connected applications.',
    icon: Workflow,
  },
  {
    number: '03',
    title: 'Transact',
    description:
      'Support property marketing, sales and bidding through a streamlined digital experience.',
    icon: Handshake,
  },
]

const benefits = [
  {
    icon: Layers3,
    title: 'One Connected Ecosystem',
    description:
      'Connect multiple property-related activities within one integrated platform.',
  },
  {
    icon: Zap,
    title: 'Simplified Experiences',
    description:
      'Create a more organised and accessible experience for property stakeholders.',
  },
  {
    icon: LockKeyhole,
    title: 'Security Conscious',
    description:
      'Keep secure digital interactions and user confidence at the centre of the experience.',
  },
  {
    icon: BarChart3,
    title: 'Better Visibility',
    description:
      'Bring property activities together to support improved visibility and coordination.',
  },
]

export default function PlatformOverview() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-[#101B32] px-6 pb-24 pt-24 lg:pb-32 lg:pt-32">

        {/* Background Effects */}
        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#C8103E]/20 blur-[140px]" />

        <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#C8103E]/10 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div>

            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 backdrop-blur-md">

              <span className="h-2 w-2 rounded-full bg-[#C8103E]" />

              <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-slate-300">
                The Way 2 Soft Platform
              </span>

            </div>

            <h1 className="mt-9 max-w-3xl text-5xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-[72px]">

              One Platform.

              <span className="block text-[#C8103E]">
                Connected
              </span>

              Property.

            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              A connected property technology ecosystem bringing tenant
              onboarding, tenancy management, rental marketing, property
              sales and secure bidding together in one digital environment.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                to="/about/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#C8103E] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-rose-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#A50D33]"
              >
                Talk to Our Team

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                to="/platform/features"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-bold text-white transition-all hover:border-[#C8103E] hover:bg-[#C8103E]"
              >
                Explore Features
                <ArrowRight size={17} />
              </Link>

            </div>

            <div className="mt-12 flex flex-wrap gap-7 border-t border-white/10 pt-8">

              <div>
                <p className="text-sm font-bold text-white">Connected</p>
                <p className="mt-1 text-xs text-slate-400">
                  Property ecosystem
                </p>
              </div>

              <div className="h-10 w-px bg-white/15" />

              <div>
                <p className="text-sm font-bold text-white">Integrated</p>
                <p className="mt-1 text-xs text-slate-400">
                  Digital applications
                </p>
              </div>

              <div className="h-10 w-px bg-white/15" />

              <div>
                <p className="text-sm font-bold text-white">Secure</p>
                <p className="mt-1 text-xs text-slate-400">
                  Digital interactions
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT VISUAL */}
          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-[#C8103E]/10 blur-[90px]" />

            <div className="relative rounded-[32px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl sm:p-8">

              {/* Dashboard Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-6">

                <div>
                  <p className="text-sm font-bold text-white">
                    Property Ecosystem
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Connected platform overview
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8103E]/20 text-[#C8103E]">
                  <Globe size={21} />
                </div>

              </div>

              {/* Platform Card */}
              <div className="my-7 rounded-2xl border border-[#C8103E]/30 bg-gradient-to-br from-[#C8103E]/20 to-transparent p-6">

                <div className="flex items-center gap-4">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8103E] text-white shadow-lg">
                    <Building2 size={27} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">
                      Way 2 Soft
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      Connected Property Ecosystem
                    </p>
                  </div>

                </div>

                <div className="mt-6 h-px bg-white/10" />

                <p className="mt-5 text-xs leading-6 text-slate-300">
                  Connecting every part of the property journey through
                  one intelligent digital environment.
                </p>

              </div>

              {/* Feature Grid */}
              <div className="grid grid-cols-2 gap-3">

                {[
                  { icon: Users, title: 'Tenant Onboarding' },
                  { icon: Building2, title: 'Tenancy Management' },
                  { icon: Search, title: 'Rental Marketing' },
                  { icon: Home, title: 'Property Sales' },
                  { icon: Handshake, title: 'Secure Bidding' },
                  { icon: ShieldCheck, title: 'Security' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all hover:border-[#C8103E]/50 hover:bg-white/[0.08]"
                  >

                    <item.icon
                      size={19}
                      className="shrink-0 text-[#C8103E]"
                    />

                    <span className="text-[11px] font-semibold text-slate-300 sm:text-xs">
                      {item.title}
                    </span>

                  </div>
                ))}

              </div>

              {/* Bottom Status */}
              <div className="mt-6 flex items-center justify-between rounded-xl bg-white/[0.04] px-4 py-4">

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#C8103E]" />

                  <span className="text-xs font-medium text-slate-300">
                    Connected Ecosystem
                  </span>
                </div>

                <ShieldCheck size={19} className="text-[#C8103E]" />

              </div>

            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E]">
                <CheckCircle2 size={23} />
              </div>

              <div>
                <p className="text-xs font-bold text-[#101B32]">
                  One Connected Platform
                </p>

                <p className="mt-1 text-[10px] text-slate-500">
                  Multiple property applications
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          INTRODUCTION
      ===================================== */}

      <section className="px-6 py-24 lg:py-32">

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div>

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
              About Our Platform
            </span>

            <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#101B32] md:text-5xl">
              Bringing the property journey together.
            </h2>

            <p className="mt-7 text-base leading-8 text-slate-500">
              Property management involves multiple stakeholders,
              processes and interactions. Way 2 Soft brings these
              experiences together through a connected digital platform.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-500">
              From tenant onboarding to property transactions, our
              ecosystem is designed to create a more organised and
              connected property experience.
            </p>

            <Link
              to="/platform/how-it-works"
              className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#C8103E] transition hover:gap-5"
            >
              Discover How It Works
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* Visual Cards */}
          <div className="grid grid-cols-2 gap-4">

            <div className="space-y-4 pt-12">

              <div className="rounded-3xl bg-[#101B32] p-7 text-white">
                <Users size={30} className="text-[#C8103E]" />

                <h3 className="mt-8 text-lg font-bold">People</h3>

                <p className="mt-3 text-xs leading-6 text-slate-400">
                  Connecting tenants, landlords and property agents.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-100 bg-slate-50 p-7">
                <Building size={30} className="text-[#C8103E]" />

                <h3 className="mt-8 text-lg font-bold text-[#101B32]">
                  Properties
                </h3>

                <p className="mt-3 text-xs leading-6 text-slate-500">
                  Bringing property opportunities into one ecosystem.
                </p>
              </div>

            </div>

            <div className="space-y-4">

              <div className="rounded-3xl border border-slate-100 bg-slate-50 p-7">
                <Workflow size={30} className="text-[#C8103E]" />

                <h3 className="mt-8 text-lg font-bold text-[#101B32]">
                  Processes
                </h3>

                <p className="mt-3 text-xs leading-6 text-slate-500">
                  Organising property-related activities.
                </p>
              </div>

              <div className="rounded-3xl bg-[#C8103E] p-7 text-white">
                <ShieldCheck size={30} />

                <h3 className="mt-8 text-lg font-bold">Trust</h3>

                <p className="mt-3 text-xs leading-6 text-white/75">
                  Supporting secure and transparent digital interactions.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          PLATFORM CAPABILITIES
      ===================================== */}

      <section
        className="bg-[#F8F8FA] px-6 py-24 lg:py-32"
        id="capabilities"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
              Platform Capabilities
            </span>

            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-[#101B32] md:text-5xl">
              Everything connected.
              <span className="block text-[#C8103E]">
                One ecosystem.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-500">
              Explore the core capabilities that bring together the
              different stages of the property journey.
            </p>

          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {capabilities.map((item) => (
              <div
                key={item.number}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8103E]/10 text-[#C8103E] transition-all duration-300 group-hover:bg-[#C8103E] group-hover:text-white">
                    <item.icon size={26} />
                  </div>

                  <span className="text-4xl font-extrabold text-slate-100 transition-colors group-hover:text-[#C8103E]/15">
                    {item.number}
                  </span>

                </div>

                <h3 className="mt-8 text-xl font-bold text-[#101B32] transition-colors group-hover:text-[#C8103E]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-7 flex items-center justify-between">

                  <span className="text-xs font-bold text-[#C8103E]">
                    Explore Capability
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C8103E]/10 text-[#C8103E] transition-all group-hover:bg-[#C8103E] group-hover:text-white">
                    <ArrowUpRight size={17} />
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================
          HOW IT WORKS
      ===================================== */}

      <section className="px-6 py-24 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
              How It Works
            </span>

            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-[#101B32] md:text-5xl">
              A connected journey.
              <span className="block text-[#C8103E]">
                A simpler experience.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-500">
              Way 2 Soft brings different property stakeholders and
              activities together through a connected digital journey.
            </p>

          </div>

          <div className="relative mt-16 grid gap-8 md:grid-cols-3">

            <div className="absolute left-[16%] right-[16%] top-10 hidden h-px border-t border-dashed border-[#C8103E]/30 md:block" />

            {steps.map((step) => (
              <div key={step.number} className="relative">

                <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-[#C8103E]/15 bg-[#C8103E]/10 text-[#C8103E]">
                  <step.icon size={32} />
                </div>

                <span className="mt-8 block text-xs font-bold tracking-[3px] text-[#C8103E]">
                  STEP {step.number}
                </span>

                <h3 className="mt-4 text-2xl font-bold text-[#101B32]">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
                  {step.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================
          WHY WAY 2 SOFT
      ===================================== */}

      <section className="bg-[#101B32] px-6 py-24 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-16 lg:grid-cols-2">

            <div>

              <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
                Why Way 2 Soft
              </span>

              <h2 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                Technology that connects the property world.
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-400">
                We bring people, properties and processes together through
                an integrated property technology ecosystem designed
                around connected experiences.
              </p>

              <Link
                to="/about/company"
                className="mt-9 inline-flex items-center gap-3 text-sm font-bold text-[#C8103E] transition hover:gap-5"
              >
                Discover Our Company
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              {benefits.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:border-[#C8103E]/50 hover:bg-white/[0.07]"
                >

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8103E]/15 text-[#C8103E]">
                    <item.icon size={23} />
                  </div>

                  <h3 className="mt-6 text-base font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-slate-400">
                    {item.description}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="px-6 py-24 lg:py-28">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[35px] bg-[#C8103E] px-8 py-16 text-center md:px-16 md:py-20">

          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[45px] border-white/10" />

          <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full border-[45px] border-white/10" />

          <div className="relative">

            <span className="text-xs font-bold uppercase tracking-[3px] text-white/75">
              Let's Connect
            </span>

            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-5xl">
              Ready to explore a connected property ecosystem?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
              Discover how Way 2 Soft brings property management,
              rental marketing, sales and bidding together.
            </p>

            <Link
              to="/about/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#C8103E] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100"
            >
              Talk to Our Team
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  )
}
