import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  Building2,
  Home,
  ShieldCheck,
  Handshake,
  Search,
  FileCheck,
  CalendarCheck,
  CreditCard,
  Bell,
  BarChart3,
  KeyRound,
  UserCheck,
  Globe,
  LockKeyhole,
  ClipboardCheck,
  TrendingUp,
  CheckCircle2,
  Smartphone,
  Settings,
  BadgeCheck,
  Workflow,
  Headphones,
} from 'lucide-react'

const mainFeatures = [
  {
    icon: Users,
    title: 'Smart Tenant Onboarding',
    description:
      'Create a smooth tenant onboarding experience with structured registration, profile management and organised application workflows.',
    points: [
      'Digital tenant registration',
      'Profile and document management',
      'Application tracking',
      'Onboarding workflow',
    ],
  },
  {
    icon: Building2,
    title: 'Complete Tenancy Management',
    description:
      'Bring tenancy-related activities together with organised property information, tenant records and management workflows.',
    points: [
      'Tenancy record management',
      'Tenant information',
      'Lease-related tracking',
      'Property management overview',
    ],
  },
  {
    icon: Search,
    title: 'Property Rental Marketing',
    description:
      'Connect rental property opportunities with potential tenants through an organised property discovery experience.',
    points: [
      'Rental property listings',
      'Property information display',
      'Property discovery',
      'Enquiry management',
    ],
  },
  {
    icon: Home,
    title: 'Property Sales Management',
    description:
      'Support property sales activities with structured listings, property information and connected sales workflows.',
    points: [
      'Property sales listings',
      'Property details management',
      'Buyer enquiries',
      'Sales opportunity tracking',
    ],
  },
  {
    icon: Handshake,
    title: 'Secure Property Bidding',
    description:
      'Support a structured digital bidding experience designed to improve visibility and transparency throughout property transactions.',
    points: [
      'Digital bidding experience',
      'Bid tracking',
      'Structured bidding process',
      'Transaction visibility',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Security & Data Protection',
    description:
      'Support secure digital experiences through access management, privacy-conscious workflows and protected user interactions.',
    points: [
      'Secure authentication',
      'Role-based access',
      'Protected user information',
      'Privacy-conscious design',
    ],
  },
]

const stakeholderFeatures = [
  {
    icon: Users,
    title: 'For Tenants',
    description:
      'A more organised property journey, from discovering rental opportunities to managing tenancy-related interactions.',
    features: [
      'Tenant registration',
      'Profile management',
      'Property discovery',
      'Rental enquiries',
    ],
    link: '/solutions/tenants',
  },
  {
    icon: Building2,
    title: 'For Landlords',
    description:
      'Organise property-related activities and access a connected environment for tenancy and property management.',
    features: [
      'Property management',
      'Tenant information',
      'Rental management',
      'Property visibility',
    ],
    link: '/solutions/landlords',
  },
  {
    icon: BriefcaseIcon,
    title: 'For Property Agents',
    description:
      'Support property professionals with connected property listings, enquiries and sales-related workflows.',
    features: [
      'Property listings',
      'Customer enquiries',
      'Rental marketing',
      'Sales opportunities',
    ],
    link: '/solutions/agents',
  },
]

const additionalFeatures = [
  {
    icon: Bell,
    title: 'Notifications',
    description:
      'Keep users informed about relevant activities and important updates.',
  },
  {
    icon: FileCheck,
    title: 'Document Management',
    description:
      'Organise property and user-related documents within structured workflows.',
  },
  {
    icon: CalendarCheck,
    title: 'Activity Tracking',
    description:
      'Maintain visibility into important property and tenancy activities.',
  },
  {
    icon: BarChart3,
    title: 'Management Insights',
    description:
      'Present useful information to support property management activities.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Experience',
    description:
      'Access platform experiences across desktop, tablet and mobile devices.',
  },
  {
    icon: LockKeyhole,
    title: 'Access Management',
    description:
      'Support controlled access based on user roles and permissions.',
  },
]

function BriefcaseIcon(props) {
  return <Building2 {...props} />
}

export default function Features() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 lg:py-32">

        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#C8103E]/20 blur-[130px]" />

        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#C8103E]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            <div>

              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-2.5">

                <span className="h-2 w-2 rounded-full bg-[#C8103E]" />

                <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-slate-300">
                  Platform Features
                </span>

              </div>

              <h1 className="mt-9 text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">

                Everything You Need.

                <span className="block text-[#C8103E]">
                  All Connected.
                </span>

              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
                Discover the capabilities that bring property management,
                tenant onboarding, rental marketing, property sales and
                secure bidding together through one connected ecosystem.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  to="/about/contact"
                  className="inline-flex items-center gap-3 rounded-full bg-[#C8103E] px-8 py-4 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-[#A50D33]"
                >
                  Talk to Our Team
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  to="/platform"
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#101B32]"
                >
                  Explore Platform
                  <ArrowRight size={18} />
                </Link>

              </div>

            </div>

            {/* HERO VISUAL */}

            <div className="relative">

              <div className="rounded-[32px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl sm:p-9">

                <div className="flex items-center justify-between border-b border-white/10 pb-6">

                  <div>
                    <p className="text-sm font-bold text-white">
                      Platform Capabilities
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Everything working together
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8103E] text-white">
                    <Workflow size={24} />
                  </div>

                </div>

                <div className="mt-7 space-y-4">

                  {[
                    { icon: Users, title: 'Tenant Onboarding', text: 'Registration and profiles' },
                    { icon: Building2, title: 'Tenancy Management', text: 'Property and tenancy workflows' },
                    { icon: Search, title: 'Rental Marketing', text: 'Property discovery and enquiries' },
                    { icon: Home, title: 'Property Sales', text: 'Connected sales opportunities' },
                    { icon: Handshake, title: 'Secure Bidding', text: 'Structured digital bidding' },
                  ].map((item, index) => (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:border-[#C8103E]/60 hover:bg-white/[0.08]"
                    >

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C8103E]/15 text-[#C8103E]">
                        <item.icon size={23} />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-white">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-xs text-slate-400">
                          {item.text}
                        </p>
                      </div>

                      <span className="text-xs font-bold text-slate-500">
                        0{index + 1}
                      </span>

                    </div>
                  ))}

                </div>

                <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#C8103E]/10 p-4">

                  <CheckCircle2 size={19} className="text-[#C8103E]" />

                  <p className="text-xs font-semibold text-slate-300">
                    One connected property ecosystem
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          INTRODUCTION
      ===================================== */}

      <section className="px-6 py-24 lg:py-28">

        <div className="mx-auto max-w-4xl text-center">

          <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
            Designed Around Your Needs
          </span>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#101B32] md:text-5xl">
            Powerful capabilities.
            <span className="block text-[#C8103E]">
              Connected experiences.
            </span>
          </h2>

          <p className="mt-7 text-base leading-8 text-slate-500">
            Way 2 Soft brings together the essential capabilities
            required across the property journey. Every feature is
            designed to support a more connected and organised experience
            for tenants, landlords and property professionals.
          </p>

        </div>

      </section>


      {/* =====================================
          MAIN FEATURES
      ===================================== */}

      <section className="bg-[#F8F8FA] px-6 py-24 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>

              <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
                Core Capabilities
              </span>

              <h2 className="mt-5 max-w-2xl text-4xl font-extrabold tracking-tight text-[#101B32] md:text-5xl">
                Explore our platform features.
              </h2>

            </div>

            <p className="max-w-md text-sm leading-7 text-slate-500">
              A connected set of property capabilities designed to
              support different stakeholders and their everyday activities.
            </p>

          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {mainFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8103E]/10 text-[#C8103E] transition-all duration-300 group-hover:bg-[#C8103E] group-hover:text-white">
                    <feature.icon size={26} />
                  </div>

                  <span className="text-4xl font-extrabold text-slate-100 group-hover:text-[#C8103E]/15">
                    0{index + 1}
                  </span>

                </div>

                <h3 className="mt-8 text-xl font-bold text-[#101B32] transition-colors group-hover:text-[#C8103E]">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

                <div className="mt-7 space-y-3 border-t border-slate-100 pt-6">

                  {feature.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-3 text-xs font-medium text-slate-600"
                    >

                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-[#C8103E]"
                      />

                      {point}

                    </div>
                  ))}

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================
          FEATURES BY STAKEHOLDER
      ===================================== */}

      <section className="px-6 py-24 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
              Built For Everyone
            </span>

            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-[#101B32] md:text-5xl">
              One platform.
              <span className="block text-[#C8103E]">
                Different experiences.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-500">
              Designed to support the different people involved in
              the property ecosystem.
            </p>

          </div>

          <div className="mt-16 grid gap-7 lg:grid-cols-3">

            {stakeholderFeatures.map((item) => (
              <div
                key={item.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E]/10 text-[#C8103E] transition-all group-hover:bg-[#C8103E] group-hover:text-white">
                  <item.icon size={29} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-[#101B32]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-7 space-y-3">

                  {item.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm text-slate-600"
                    >
                      <CheckCircle2 size={16} className="text-[#C8103E]" />
                      {feature}
                    </div>
                  ))}

                </div>

                <Link
                  to={item.link}
                  className="mt-9 inline-flex items-center gap-3 text-sm font-bold text-[#C8103E] transition-all hover:gap-5"
                >
                  Explore Solution
                  <ArrowRight size={17} />
                </Link>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================
          ADDITIONAL FEATURES
      ===================================== */}

      <section className="bg-[#F8F8FA] px-6 py-24 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
              More Capabilities
            </span>

            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-[#101B32] md:text-5xl">
              Built for connected operations.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-500">
              Additional capabilities that help create a more organised
              and accessible property technology experience.
            </p>

          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {additionalFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8103E]/30 hover:shadow-lg"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E] transition-all group-hover:bg-[#C8103E] group-hover:text-white">
                  <feature.icon size={22} />
                </div>

                <div>

                  <h3 className="text-base font-bold text-[#101B32]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-slate-500">
                    {feature.description}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================
          SECURITY SECTION
      ===================================== */}

      <section className="bg-[#101B32] px-6 py-24 lg:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E]/15 text-[#C8103E]">
              <ShieldCheck size={32} />
            </div>

            <span className="mt-8 block text-xs font-bold uppercase tracking-[3px] text-[#C8103E]">
              Security & Trust
            </span>

            <h2 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl">
              Security at the centre of every interaction.
            </h2>

            <p className="mt-7 text-base leading-8 text-slate-400">
              Property technology requires confidence, privacy and
              responsible handling of user information. Way 2 Soft
              focuses on security-conscious digital experiences across
              its connected ecosystem.
            </p>

            <Link
              to="/platform"
              className="mt-9 inline-flex items-center gap-3 text-sm font-bold text-[#C8103E] transition-all hover:gap-5"
            >
              Discover Our Platform
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {[
              {
                icon: LockKeyhole,
                title: 'Secure Access',
                description: 'Support controlled access to platform resources.',
              },
              {
                icon: UserCheck,
                title: 'User Management',
                description: 'Organise user accounts and permissions.',
              },
              {
                icon: ShieldCheck,
                title: 'Data Protection',
                description: 'Prioritise privacy-conscious data handling.',
              },
              {
                icon: BadgeCheck,
                title: 'Trusted Interactions',
                description: 'Support confidence across digital workflows.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-[#C8103E]/50"
              >

                <item.icon size={27} className="text-[#C8103E]" />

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
              Discover What's Possible
            </span>

            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-5xl">
              Experience a smarter way to connect property.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
              Explore the Way 2 Soft platform and discover how
              connected property technology can simplify experiences.
            </p>

            <Link
              to="/about/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#C8103E] shadow-xl transition-all hover:-translate-y-1 hover:bg-slate-100"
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
