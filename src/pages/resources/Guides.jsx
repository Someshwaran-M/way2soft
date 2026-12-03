import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  BookOpen,
  Users,
  Building2,
  BriefcaseBusiness,
  Gavel,
  ShieldCheck,
  ArrowRight,
  Clock,
  FileText,
  PlayCircle,
  ChevronRight,
  GraduationCap,
  Headphones,
} from 'lucide-react'

const categories = [
  { name: 'All Guides', icon: BookOpen },
  { name: 'Getting Started', icon: GraduationCap },
  { name: 'For Tenants', icon: Users },
  { name: 'For Landlords', icon: Building2 },
  { name: 'For Agents', icon: BriefcaseBusiness },
  { name: 'Property Bidding', icon: Gavel },
]

const guides = [
  {
    category: 'Getting Started',
    title: 'Getting Started with Way 2 Soft',
    description:
      'Discover the platform, understand its applications, and explore the connected property ecosystem.',
    level: 'Beginner',
    time: '5 min read',
    icon: BookOpen,
    type: 'Platform Guide',
  },
  {
    category: 'For Tenants',
    title: 'A Tenant’s Guide to Property Services',
    description:
      'Understand how tenants can explore properties and navigate rental-related activities.',
    level: 'Beginner',
    time: '7 min read',
    icon: Users,
    type: 'User Guide',
  },
  {
    category: 'For Landlords',
    title: 'Introduction to Property Management',
    description:
      'Learn about organising property information and understanding rental management workflows.',
    level: 'Intermediate',
    time: '8 min read',
    icon: Building2,
    type: 'Management Guide',
  },
  {
    category: 'For Agents',
    title: 'Property Agent Platform Guide',
    description:
      'Explore property listing, sales workflows, and the tools designed for property agents.',
    level: 'Intermediate',
    time: '6 min read',
    icon: BriefcaseBusiness,
    type: 'Agent Guide',
  },
  {
    category: 'Property Bidding',
    title: 'Understanding Property Bidding',
    description:
      'Learn the basics of digital property bidding and the different stages of a bidding process.',
    level: 'Beginner',
    time: '6 min read',
    icon: Gavel,
    type: 'Application Guide',
  },
  {
    category: 'Getting Started',
    title: 'Account Access and Security',
    description:
      'Understand account access, authentication, and important security considerations.',
    level: 'Beginner',
    time: '4 min read',
    icon: ShieldCheck,
    type: 'Security Guide',
  },
]

const featuredGuides = [
  {
    number: '01',
    title: 'Explore the Way 2 Soft Platform',
    description:
      'Start with an overview of the connected property ecosystem and its applications.',
    icon: BookOpen,
    tag: 'Platform',
    link: '/platform',
  },
  {
    number: '02',
    title: 'Discover Rental Management',
    description:
      'Understand the rental management application and its intended workflows.',
    icon: Building2,
    tag: 'Application',
    link: '/applications/rental-management',
  },
  {
    number: '03',
    title: 'Explore Property Sales',
    description:
      'Learn about the digital property sales experience and its key stages.',
    icon: FileText,
    tag: 'Application',
    link: '/applications/property-sales',
  },
]

export default function Guides() {
  const [activeCategory, setActiveCategory] = useState('All Guides')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredGuides = guides.filter((guide) => {
    const matchesCategory =
      activeCategory === 'All Guides' ||
      guide.category === activeCategory

    const matchesSearch =
      guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.description.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <main className="min-h-screen bg-white text-[#101B32]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/80">
            <GraduationCap size={17} />
            Way 2 Soft Resource Centre
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
            Learn. Explore.
            <span className="block text-[#E54B6B]">
              Move Forward.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            Explore helpful guides and resources to better understand the
            Way 2 Soft platform and its connected property applications.
          </p>

          {/* SEARCH */}
          <div className="mx-auto mt-10 flex max-w-2xl items-center gap-3 rounded-2xl bg-white p-2 shadow-2xl">
            <Search size={21} className="ml-3 shrink-0 text-gray-400" />

            <input
              type="text"
              placeholder="Search guides and resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent px-2 py-3 text-sm text-[#101B32] outline-none placeholder:text-gray-400"
            />

            <button
              type="button"
              className="rounded-xl bg-[#C8103E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A80D34]"
            >
              Search
            </button>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-5 text-sm text-white/50">
            <span className="flex items-center gap-2">
              <BookOpen size={16} /> Learning Resources
            </span>
            <span className="flex items-center gap-2">
              <FileText size={16} /> Practical Guides
            </span>
            <span className="flex items-center gap-2">
              <PlayCircle size={16} /> Step-by-step Learning
            </span>
          </div>
        </div>
      </section>

      {/* FEATURED GUIDES */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
                Start Learning
              </span>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Featured Guides
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-gray-500">
                Start with our recommended resources to understand the
                platform and its applications.
              </p>
            </div>

            <Link
              to="/resources/faqs"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#C8103E] hover:gap-3"
            >
              Visit FAQs <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredGuides.map((guide) => {
              const Icon = guide.icon

              return (
                <Link
                  key={guide.number}
                  to={guide.link}
                  className="group rounded-3xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-gray-200">
                      {guide.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#C8103E] transition group-hover:bg-[#C8103E] group-hover:text-white">
                      <Icon size={23} />
                    </div>
                  </div>

                  <span className="mt-8 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500">
                    {guide.tag}
                  </span>

                  <h3 className="mt-4 text-xl font-bold transition group-hover:text-[#C8103E]">
                    {guide.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {guide.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5">
                    <span className="text-sm font-semibold text-[#101B32]">
                      Explore Guide
                    </span>

                    <ArrowRight
                      size={19}
                      className="text-[#C8103E] transition group-hover:translate-x-2"
                    />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ALL GUIDES */}
      <section className="bg-gray-50 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Resource Library
            </span>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Explore All Guides
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
              Find resources based on your role and the property services
              you want to explore.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[260px_1fr]">

            {/* SIDEBAR */}
            <aside>
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-400">
                Browse Categories
              </h3>

              <div className="space-y-2">
                {categories.map((category) => {
                  const Icon = category.icon

                  return (
                    <button
                      key={category.name}
                      onClick={() => setActiveCategory(category.name)}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-4 text-left text-sm font-semibold transition ${
                        activeCategory === category.name
                          ? 'bg-[#C8103E] text-white shadow-lg shadow-red-900/10'
                          : 'bg-white text-[#101B32] hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={19} />
                      {category.name}
                    </button>
                  )
                })}
              </div>

              <div className="mt-8 rounded-2xl bg-[#101B32] p-6 text-white">
                <Headphones size={27} className="text-[#E54B6B]" />

                <h3 className="mt-5 text-lg font-bold">
                  Need assistance?
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/60">
                  Find answers to common questions or get in touch with
                  our team.
                </p>

                <Link
                  to="/resources/faqs"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#F06A86]"
                >
                  Browse FAQs <ArrowRight size={16} />
                </Link>
              </div>
            </aside>

            {/* GUIDE CARDS */}
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold">
                    {activeCategory}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {filteredGuides.length} resources available
                  </p>
                </div>

                <span className="rounded-full bg-red-50 px-4 py-2 text-xs font-bold text-[#C8103E]">
                  WAY 2 SOFT RESOURCES
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {filteredGuides.length > 0 ? (
                  filteredGuides.map((guide) => {
                    const Icon = guide.icon

                    return (
                      <article
                        key={guide.title}
                        className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#C8103E]/30 hover:shadow-lg"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-[#C8103E]">
                            <Icon size={23} />
                          </div>

                          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500">
                            {guide.level}
                          </span>
                        </div>

                        <span className="mt-6 block text-xs font-bold uppercase tracking-wider text-[#C8103E]">
                          {guide.type}
                        </span>

                        <h3 className="mt-2 text-lg font-bold transition group-hover:text-[#C8103E]">
                          {guide.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-gray-500">
                          {guide.description}
                        </p>

                        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                          <span className="flex items-center gap-2 text-xs text-gray-400">
                            <Clock size={15} />
                            {guide.time}
                          </span>

                          <span className="flex items-center gap-1 text-sm font-bold text-[#C8103E]">
                            Explore <ChevronRight size={17} />
                          </span>
                        </div>
                      </article>
                    )
                  })
                ) : (
                  <div className="col-span-full rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
                    <Search
                      size={35}
                      className="mx-auto text-gray-300"
                    />

                    <h3 className="mt-4 text-lg font-bold">
                      No guides found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Try another search term or select a different category.
                    </p>

                    <button
                      onClick={() => {
                        setSearchTerm('')
                        setActiveCategory('All Guides')
                      }}
                      className="mt-5 rounded-lg bg-[#C8103E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A80D34]"
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LEARNING SECTION */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
                Simple Learning
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                Everything you need,
                <span className="block text-[#C8103E]">
                  in one place.
                </span>
              </h2>

              <p className="mt-5 leading-8 text-gray-500">
                Our resource centre is designed to make information
                easier to discover. Explore the platform, understand
                applications, and find relevant information through
                organised learning resources.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  'Role-based learning resources',
                  'Organised platform information',
                  'Application-specific guides',
                  'Quick access to support resources',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-50 text-[#C8103E]">
                      <ChevronRight size={15} />
                    </div>

                    <span className="text-sm font-semibold text-[#101B32]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* VISUAL CARD */}
            <div className="relative">
              <div className="absolute -inset-5 rounded-[2rem] bg-[#C8103E]/5 blur-2xl" />

              <div className="relative overflow-hidden rounded-3xl bg-[#101B32] p-8 text-white md:p-10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/50">
                      RESOURCE CENTRE
                    </p>

                    <h3 className="mt-2 text-2xl font-bold">
                      Learning Dashboard
                    </h3>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8103E]">
                    <GraduationCap size={25} />
                  </div>
                </div>

                <div className="mt-10 space-y-4">
                  {[
                    ['Platform Overview', 'Explore the ecosystem'],
                    ['Tenant Resources', 'Property journey'],
                    ['Landlord Resources', 'Rental management'],
                    ['Agent Resources', 'Sales and listings'],
                  ].map(([title, subtitle], index) => (
                    <div
                      key={title}
                      className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-[#F06A86]">
                        0{index + 1}
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold">
                          {title}
                        </h4>

                        <p className="mt-1 text-xs text-white/45">
                          {subtitle}
                        </p>
                      </div>

                      <ArrowRight
                        size={17}
                        className="ml-auto text-white/40"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-7 rounded-xl bg-[#C8103E] p-5">
                  <p className="text-sm font-bold">
                    Discover more with Way 2 Soft
                  </p>

                  <p className="mt-1 text-xs text-white/75">
                    Explore connected property applications.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#101B32] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E54B6B]">
            We're Here to Help
          </span>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Have more questions?
          </h2>

          <p className="mt-5 leading-7 text-white/60">
            Visit our FAQ centre or contact our team for further
            information about Way 2 Soft.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/resources/faqs"
              className="rounded-xl bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A80D34]"
            >
              View FAQs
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