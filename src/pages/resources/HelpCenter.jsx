import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  MessageCircle,
  BookOpen,
  FileText,
  ShieldCheck,
  Users,
  Building2,
  Home,
  CreditCard,
  Settings,
  ChevronDown,
  Headphones,
  LifeBuoy,
  Mail,
  HelpCircle,
  ClipboardList,
  Gavel,
} from 'lucide-react'

const categories = [
  {
    icon: Users,
    title: 'Account & Registration',
    description: 'Get help with account creation, login, and profile settings.',
    count: 'Account support',
  },
  {
    icon: Home,
    title: 'Property Management',
    description: 'Learn how to manage property listings and rental information.',
    count: 'Property support',
  },
  {
    icon: Building2,
    title: 'Landlord & Agent Support',
    description: 'Find guidance for landlords, agencies, and property professionals.',
    count: 'Professional support',
  },
  {
    icon: CreditCard,
    title: 'Payments & Transactions',
    description: 'Understand payment information and property transaction processes.',
    count: 'Transaction support',
  },
  {
    icon: Gavel,
    title: 'Bidding & Auctions',
    description: 'Explore bidding processes, auction information, and participation.',
    count: 'Auction support',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Privacy',
    description: 'Learn about account security and personal information.',
    count: 'Security support',
  },
]

const popularArticles = [
  {
    icon: Users,
    title: 'How to create a Way 2 Soft account?',
    category: 'Account & Registration',
    description: 'A guide to getting started with your account.',
  },
  {
    icon: Building2,
    title: 'How to register your property?',
    category: 'Property Management',
    description: 'Understand the property registration process.',
  },
  {
    icon: FileText,
    title: 'How to manage property documents?',
    category: 'Documents',
    description: 'Learn about organising important property records.',
  },
  {
    icon: Gavel,
    title: 'How does property bidding work?',
    category: 'Bidding & Auctions',
    description: 'Understand the basic stages of property bidding.',
  },
]

const faqs = [
  {
    question: 'What is Way 2 Soft?',
    answer:
      'Way 2 Soft is a connected property technology platform designed to bring property-related services, people, and activities together in one digital ecosystem.',
  },
  {
    question: 'Who can use the Way 2 Soft platform?',
    answer:
      'The platform is designed for property tenants, landlords, property agents, and other property-related participants.',
  },
  {
    question: 'How can I register as a property agent?',
    answer:
      'Navigate to the agent registration section, provide the required agency information, and submit your registration for the applicable review process.',
  },
  {
    question: 'Can landlords manage their properties?',
    answer:
      'The landlord solution is designed to support property information management, tenant coordination, and rental-related activities.',
  },
  {
    question: 'How can I participate in property bidding?',
    answer:
      'Explore the bidding section, review the property details and auction conditions, and follow the participation instructions provided for the relevant auction.',
  },
  {
    question: 'How can I contact customer support?',
    answer:
      'Visit the Contact Us page and use the available contact options to send your enquiry to the Way 2 Soft team.',
  },
]

const quickLinks = [
  {
    icon: BookOpen,
    title: 'Platform Guide',
    description: 'Understand the Way 2 Soft ecosystem.',
    link: '/platform',
  },
  {
    icon: Home,
    title: 'Tenant Solutions',
    description: 'Explore services designed for tenants.',
    link: '/solutions/tenants',
  },
  {
    icon: Building2,
    title: 'Landlord Solutions',
    description: 'Discover property management solutions.',
    link: '/solutions/landlords',
  },
  {
    icon: BriefcaseIcon,
    title: 'Agent Solutions',
    description: 'Explore tools for property professionals.',
    link: '/solutions/agents',
  },
]

function BriefcaseIcon({ size = 24, ...props }) {
  return <Building2 size={size} {...props} />
}

export default function HelpCenter() {
  const [search, setSearch] = useState('')
  const [openFaq, setOpenFaq] = useState(0)

  const filteredArticles = popularArticles.filter((article) =>
    `${article.title} ${article.category} ${article.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const filteredFaqs = faqs.filter((faq) =>
    `${faq.question} ${faq.answer}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <main className="overflow-hidden bg-white text-[#101B32]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 text-white lg:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
            <LifeBuoy size={16} className="text-[#C8103E]" />
            Way 2 Soft Support Centre
          </span>

          <h1 className="mt-8 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            How Can We
            <span className="text-[#C8103E]"> Help You?</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Find answers, explore helpful resources, and get guidance
            on using the Way 2 Soft property ecosystem.
          </p>

          {/* SEARCH */}
          <div className="mx-auto mt-10 flex max-w-2xl items-center gap-3 rounded-2xl bg-white p-3 shadow-2xl">
            <Search className="ml-3 shrink-0 text-slate-400" size={23} />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for help, articles, or questions..."
              className="w-full border-0 bg-transparent px-2 py-3 text-sm text-[#101B32] outline-none placeholder:text-slate-400 focus:ring-0"
            />

            <button
              type="button"
              className="rounded-xl bg-[#C8103E] px-6 py-3 font-semibold text-white transition hover:bg-[#A50D33]"
            >
              Search
            </button>
          </div>

          <p className="mt-5 text-sm text-slate-400">
            Popular searches: Account, Property, Registration, Bidding
          </p>
        </div>
      </section>

      {/* HELP CATEGORIES */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Browse Help Topics
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              What Do You Need Help With?
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore our support categories to find information
              related to your property journey.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => {
              const Icon = category.icon

              return (
                <div
                  key={category.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E] transition group-hover:bg-[#C8103E] group-hover:text-white">
                      <Icon size={26} />
                    </div>

                    <span className="text-sm font-semibold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {category.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {category.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C8103E]">
                    {category.count}
                    <ArrowRight size={16} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* POPULAR ARTICLES */}
      <section className="bg-[#F8F9FB] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
                Knowledge Base
              </span>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Popular Help Articles.
              </h2>

              <p className="mt-4 text-slate-600">
                Find useful information and guides to get started.
              </p>
            </div>

            <Link
              to="/resources/guides"
              className="inline-flex items-center gap-2 font-semibold text-[#C8103E]"
            >
              View All Guides
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article) => {
                const Icon = article.icon

                return (
                  <div
                    key={article.title}
                    className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#C8103E]/30 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E]">
                      <Icon size={23} />
                    </div>

                    <div className="flex-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#C8103E]">
                        {article.category}
                      </span>

                      <h3 className="mt-2 text-lg font-bold">
                        {article.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {article.description}
                      </p>

                      <button
                        type="button"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C8103E]"
                      >
                        Read Article
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="col-span-full rounded-2xl border border-slate-200 bg-white p-10 text-center">
                <Search className="mx-auto text-slate-400" size={32} />
                <h3 className="mt-4 text-lg font-bold">
                  No articles found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try another search term.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Explore Way 2 Soft
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Find the Right Place to Start.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore the platform and discover solutions designed for
              different property participants.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((item) => {
              const Icon = item.icon

              return (
                <Link
                  key={item.title}
                  to={item.link}
                  className="group rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8103E]/10 text-[#C8103E] transition group-hover:bg-[#C8103E] group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C8103E]">
                    Explore
                    <ArrowRight size={16} />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-[#F8F9FB] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Frequently Asked Questions
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Quick Answers to
              <span className="block text-[#C8103E]">
                Common Questions.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Find answers to common questions about Way 2 Soft,
              registration, property management, and bidding.
            </p>

            <Link
              to="/resources/faqs"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#C8103E] px-6 py-3 font-semibold text-white transition hover:bg-[#A50D33]"
            >
              View All FAQs
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-semibold">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#C8103E] transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-slate-100 px-5 pb-5 pt-4">
                    <p className="text-sm leading-7 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}

            {filteredFaqs.length === 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
                No matching questions found.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTACT SUPPORT */}
      <section className="bg-[#101B32] px-6 py-24 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E]">
            <Headphones size={32} />
          </div>

          <span className="mt-7 block text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
            Need More Assistance?
          </span>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            We're Here to Help You.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Can't find what you're looking for? Get in touch with our
            support team and share your questions or concerns.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/about/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A50D33]"
            >
              Contact Support
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="mailto:support@way2soft.com"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              <Mail size={18} />
              Email Support
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}