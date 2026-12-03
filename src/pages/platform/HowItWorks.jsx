import { Link } from 'react-router-dom'

import {
  ArrowRight,
  ArrowUpRight,
  Users,
  Building2,
  Home,
  Search,
  FileCheck,
  Handshake,
  ShieldCheck,
  UserPlus,
  ClipboardList,
  KeyRound,
  CheckCircle2,
  Globe,
  Workflow,
  Building,
  BadgeCheck,
  MousePointerClick,
  UserCheck,
  CalendarCheck,
  LockKeyhole,
  TrendingUp,
  CircleCheck,
  ArrowDown,
  Layers3,
} from 'lucide-react'

const journeys = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Explore available rental properties and property sales opportunities through a connected property environment.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Connect',
    description:
      'Connect tenants, landlords and property agents through organised digital interactions.',
    icon: Users,
  },
  {
    number: '03',
    title: 'Manage',
    description:
      'Support property listings, tenant onboarding and tenancy-related activities.',
    icon: Workflow,
  },
  {
    number: '04',
    title: 'Transact',
    description:
      'Bring property sales and bidding activities into a structured digital experience.',
    icon: Handshake,
  },
]

const tenantSteps = [
  {
    icon: UserPlus,
    title: 'Create an Account',
    description:
      'Register and create a tenant profile to begin the property journey.',
  },
  {
    icon: Search,
    title: 'Explore Properties',
    description:
      'Discover available rental properties and review relevant property information.',
  },
  {
    icon: FileCheck,
    title: 'Submit Enquiries',
    description:
      'Express interest in suitable properties and provide the required information.',
  },
  {
    icon: KeyRound,
    title: 'Manage Tenancy',
    description:
      'Access tenancy-related information and stay connected throughout the rental journey.',
  },
]

const landlordSteps = [
  {
    icon: Building2,
    title: 'Register Properties',
    description:
      'Add property information and organise property-related details.',
  },
  {
    icon: ClipboardList,
    title: 'Manage Listings',
    description:
      'Maintain property listings and relevant rental information.',
  },
  {
    icon: Users,
    title: 'Connect with Tenants',
    description:
      'Receive and manage tenant enquiries through a connected experience.',
  },
  {
    icon: BarIcon,
    title: 'Manage Tenancies',
    description:
      'Maintain visibility into property and tenancy-related activities.',
  },
]

const agentSteps = [
  {
    icon: UserCheck,
    title: 'Agent Registration',
    description:
      'Create an agent profile and provide relevant professional information.',
  },
  {
    icon: Building,
    title: 'Manage Properties',
    description:
      'Organise property listings and property-related information.',
  },
  {
    icon: Search,
    title: 'Market Properties',
    description:
      'Present rental and sales opportunities to potential customers.',
  },
  {
    icon: Handshake,
    title: 'Manage Opportunities',
    description:
      'Coordinate enquiries and support property-related transactions.',
  },
]

const transactionSteps = [
  {
    number: '01',
    title: 'Property Discovery',
    description:
      'Users explore available properties and review listing information.',
  },
  {
    number: '02',
    title: 'Interest & Enquiry',
    description:
      'Interested users connect with the relevant property professional.',
  },
  {
    number: '03',
    title: 'Property Interaction',
    description:
      'The relevant rental, sales or bidding workflow progresses.',
  },
  {
    number: '04',
    title: 'Transaction Progress',
    description:
      'Property-related activities move forward through the applicable process.',
  },
]

function BarIcon(props) {
  return <CalendarCheck {...props} />
}

export default function HowItWorks() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 lg:py-32">

        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#C8103E]/20 blur-[140px]" />

        <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#C8103E]/10 blur-[120px]" />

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

            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-2.5">

              <span className="h-2 w-2 rounded-full bg-[#C8103E]" />

              <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-slate-300">
                How Way 2 Soft Works
              </span>

            </div>

            <h1 className="mt-9 text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">

              One Connected.

              <span className="block text-[#C8103E]">
                Property Journey.
              </span>

            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Discover how Way 2 Soft connects tenants, landlords,
              property agents and property transactions through
              one integrated property technology ecosystem.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                to="/about/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#C8103E] px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#A50D33]"
              >
                Talk to Our Team
                <ArrowUpRight size={18} />
              </Link>

              <a
                href="#property-journey"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#101B32]"
              >
                Explore the Process
                <ArrowRight size={18} />
              </a>

            </div>

          </div>

          {/* RIGHT VISUAL */}

          <div className="relative">

            <div className="rounded-[32px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl sm:p-9">

              <div className="flex items-center justify-between border-b border-white/10 pb-6">

                <div>
                  <p className="text-sm font-bold text-white">
                    Connected Property Ecosystem
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    How everything comes together
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8103E] text-white">
                  <Globe size={25} />
                </div>

              </div>

              {/* CENTRAL PLATFORM */}

              <div className="my-8 rounded-2xl border border-[#C8103E]/30 bg-[#C8103E]/10 p-6 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E] text-white">
                  <Building2 size={30} />
                </div>

                <h3 className="mt-4 text-xl font-bold text-white">
                  Way 2 Soft
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  Connected Property Platform
                </p>

              </div>

              {/* STAKEHOLDERS */}

              <div className="grid grid-cols-3 gap-3">

                {[
                  { icon: Users, title: 'Tenants' },
                  { icon: Building2, title: 'Landlords' },
                  { icon: UserCheck, title: 'Agents' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center transition hover:border-[#C8103E]/50"
                  >

                    <item.icon
                      size={25}
                      className="mx-auto text-[#C8103E]"
                    />

                    <p className="mt-3 text-xs font-semibold text-white">
                      {item.title}
                    </p>

                  </div>
                ))}

              </div>

              <div className="my-5 flex justify-center">
                <ArrowDown size={21} className="text-[#C8103E]" />
              </div>

              <div className="grid grid-cols-2 gap-3">

                {[
                  'Rental Management',
                  'Property Sales',
                  'Property Marketing',
                  'Secure Bidding',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center"
                  >
                    <p className="text-[11px] font-semibold text-slate-300">
                      {item}
                    </p>
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          PROPERTY JOURNEY
      ========================================= */}

      <section
        id="property-journey"
        className="px-6 py-24 lg:py-32"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
              The Complete Journey
            </span>

            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-[#101B32] md:text-5xl">
              From discovery to transaction.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-500">
              Way 2 Soft brings together the key stages of the property
              journey through a connected digital environment.
            </p>

          </div>

          <div className="relative mt-20 grid gap-8 md:grid-cols-4">

            <div className="absolute left-[12%] right-[12%] top-10 hidden h-px border-t border-dashed border-[#C8103E]/30 md:block" />

            {journeys.map((step) => (
              <div key={step.number} className="relative">

                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#C8103E]/20 bg-[#C8103E]/10 text-[#C8103E]">
                  <step.icon size={30} />
                </div>

                <p className="mt-8 text-xs font-bold tracking-[3px] text-[#C8103E]">
                  STEP {step.number}
                </p>

                <h3 className="mt-3 text-xl font-bold text-[#101B32]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =========================================
          TENANT JOURNEY
      ========================================= */}

      <section className="bg-[#F8F8FA] px-6 py-24 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            <div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E]/10 text-[#C8103E]">
                <Users size={32} />
              </div>

              <span className="mt-8 block text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
                Tenant Experience
              </span>

              <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[#101B32] md:text-5xl">
                A simpler journey for tenants.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-500">
                From creating an account to discovering rental
                opportunities, Way 2 Soft supports a more organised
                tenant experience.
              </p>

              <Link
                to="/solutions/tenants"
                className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#C8103E] hover:gap-5"
              >
                Explore Tenant Solutions
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="space-y-5">

              {tenantSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-x-1 hover:border-[#C8103E]/30 hover:shadow-lg"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E] group-hover:bg-[#C8103E] group-hover:text-white">
                    <step.icon size={22} />
                  </div>

                  <div className="flex-1">

                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold tracking-wider text-[#C8103E]">
                        0{index + 1}
                      </span>

                      <h3 className="text-base font-bold text-[#101B32]">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-xs leading-7 text-slate-500">
                      {step.description}
                    </p>

                  </div>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-slate-300 transition group-hover:text-[#C8103E]"
                  />

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          LANDLORD JOURNEY
      ========================================= */}

      <section className="px-6 py-24 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            <div className="order-2 space-y-5 lg:order-1">

              {landlordSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:translate-x-1 hover:border-[#C8103E]/30 hover:shadow-lg"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E] group-hover:bg-[#C8103E] group-hover:text-white">
                    <step.icon size={22} />
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold text-[#C8103E]">
                        0{index + 1}
                      </span>

                      <h3 className="text-base font-bold text-[#101B32]">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-xs leading-7 text-slate-500">
                      {step.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>

            <div className="order-1 lg:order-2">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E]/10 text-[#C8103E]">
                <Building2 size={32} />
              </div>

              <span className="mt-8 block text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
                Landlord Experience
              </span>

              <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[#101B32] md:text-5xl">
                More visibility. Better property management.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-500">
                Way 2 Soft provides a connected environment for landlords
                to organise property information, rental listings and
                tenancy-related activities.
              </p>

              <Link
                to="/solutions/landlords"
                className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#C8103E] hover:gap-5"
              >
                Explore Landlord Solutions
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          AGENT JOURNEY
      ========================================= */}

      <section className="bg-[#F8F8FA] px-6 py-24 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            <div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E]/10 text-[#C8103E]">
                <UserCheck size={32} />
              </div>

              <span className="mt-8 block text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
                Property Agent Experience
              </span>

              <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[#101B32] md:text-5xl">
                Connect properties with opportunities.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-500">
                Support property agents with a structured environment
                for managing property information, marketing opportunities
                and customer enquiries.
              </p>

              <Link
                to="/solutions/agents"
                className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#C8103E] hover:gap-5"
              >
                Explore Agent Solutions
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="space-y-5">

              {agentSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-x-1 hover:border-[#C8103E]/30 hover:shadow-lg"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E] group-hover:bg-[#C8103E] group-hover:text-white">
                    <step.icon size={22} />
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold text-[#C8103E]">
                        0{index + 1}
                      </span>

                      <h3 className="text-base font-bold text-[#101B32]">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-xs leading-7 text-slate-500">
                      {step.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          PROPERTY TRANSACTION WORKFLOW
      ========================================= */}

      <section className="px-6 py-24 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
              Property Transactions
            </span>

            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-[#101B32] md:text-5xl">
              From property discovery to transaction.
            </h2>

            <p className="mt-6 leading-8 text-slate-500">
              A connected approach to property rental, marketing,
              sales and bidding activities.
            </p>

          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {transactionSteps.map((step) => (
              <div
                key={step.number}
                className="relative rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
              >

                <span className="text-4xl font-extrabold text-[#C8103E]/20">
                  {step.number}
                </span>

                <h3 className="mt-7 text-lg font-bold text-[#101B32]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>

                <div className="mt-7 h-1 w-12 rounded-full bg-[#C8103E] transition-all duration-300 group-hover:w-20" />

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =========================================
          CONNECTED ECOSYSTEM
      ========================================= */}

      <section className="bg-[#101B32] px-6 py-24 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            <div>

              <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
                One Connected Ecosystem
              </span>

              <h2 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                Every stakeholder. One connected experience.
              </h2>

              <p className="mt-7 text-base leading-8 text-slate-400">
                Way 2 Soft brings the different participants and
                activities of the property ecosystem together.
                Each experience contributes to a more connected
                property journey.
              </p>

              <div className="mt-9 space-y-5">

                {[
                  'Connected property experiences',
                  'Organised digital workflows',
                  'Property-focused applications',
                  'Security-conscious interactions',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">

                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-[#C8103E]"
                    />

                    <span className="text-sm text-slate-300">
                      {item}
                    </span>

                  </div>
                ))}

              </div>

            </div>

            {/* ECOSYSTEM VISUAL */}

            <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-7 sm:p-10">

              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-[#C8103E] text-white shadow-xl shadow-rose-950/30">
                <Globe size={43} />
              </div>

              <div className="my-6 text-center">

                <h3 className="text-xl font-bold text-white">
                  Way 2 Soft
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  Connected Property Ecosystem
                </p>

              </div>

              <div className="grid grid-cols-2 gap-4">

                {[
                  { icon: Users, title: 'Tenants' },
                  { icon: Building2, title: 'Landlords' },
                  { icon: UserCheck, title: 'Agents' },
                  { icon: Home, title: 'Properties' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4"
                  >

                    <item.icon
                      size={21}
                      className="text-[#C8103E]"
                    />

                    <span className="text-xs font-semibold text-white">
                      {item.title}
                    </span>

                  </div>
                ))}

              </div>

              <div className="mt-5 rounded-xl border border-[#C8103E]/30 bg-[#C8103E]/10 p-5 text-center">

                <Layers3 size={25} className="mx-auto text-[#C8103E]" />

                <p className="mt-3 text-sm font-bold text-white">
                  Connected Applications
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  Rental Management · Property Sales · Bidding
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="px-6 py-24 lg:py-28">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[35px] bg-[#C8103E] px-8 py-16 text-center md:px-16 md:py-20">

          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[45px] border-white/10" />

          <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full border-[45px] border-white/10" />

          <div className="relative">

            <span className="text-xs font-bold uppercase tracking-[3px] text-white/75">
              Start Your Journey
            </span>

            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-5xl">
              Let's connect the future of property.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
              Discover how Way 2 Soft brings property stakeholders,
              applications and transactions together.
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
