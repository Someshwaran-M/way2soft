import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronDown,
  Search,
  MessageCircle,
  ShieldCheck,
  Building2,
  Users,
  CreditCard,
  ArrowRight,
  HelpCircle,
  Headphones,
} from 'lucide-react'

const categories = [
  { name: 'General', icon: HelpCircle },
  { name: 'Tenants', icon: Users },
  { name: 'Landlords', icon: Building2 },
  { name: 'Agents', icon: Headphones },
  { name: 'Payments & Security', icon: ShieldCheck },
]

const faqs = [
  {
    category: 'General',
    question: 'What is Way 2 Soft?',
    answer:
      'Way 2 Soft is a connected property technology platform designed to bring tenants, landlords, and property agents together through a unified digital experience.',
  },
  {
    category: 'General',
    question: 'Who can use the Way 2 Soft platform?',
    answer:
      'The platform is designed for tenants, landlords, property owners, and property agents looking for a more organised way to manage property-related activities.',
  },
  {
    category: 'General',
    question: 'How do I get started?',
    answer:
      'Explore the platform and choose the relevant user journey. Registration and account access options can be provided through the appropriate application.',
  },
  {
    category: 'Tenants',
    question: 'How can tenants find available properties?',
    answer:
      'Tenants can explore property listings, review property details, and follow the application process through the relevant property services.',
  },
  {
    category: 'Tenants',
    question: 'Can I track my rental information?',
    answer:
      'The rental management experience is designed to help tenants access relevant rental information and manage property-related activities in one place.',
  },
  {
    category: 'Tenants',
    question: 'How can I contact my landlord or agent?',
    answer:
      'Use the available communication options within the platform or contact the relevant property representative directly.',
  },
  {
    category: 'Landlords',
    question: 'How can landlords manage their properties?',
    answer:
      'The platform is designed to help landlords organise property information, rental activities, tenant details, and property-related workflows.',
  },
  {
    category: 'Landlords',
    question: 'Can I manage multiple properties?',
    answer:
      'Way 2 Soft is designed around connected property management. The availability of multi-property features depends on the application configuration.',
  },
  {
    category: 'Landlords',
    question: 'Can landlords monitor rental activities?',
    answer:
      'Rental management tools are intended to provide a more organised view of relevant rental activities and property information.',
  },
  {
    category: 'Agents',
    question: 'How can property agents use Way 2 Soft?',
    answer:
      'Agents can use the platform to support property listings, sales activities, property bidding workflows, and communication with relevant parties.',
  },
  {
    category: 'Agents',
    question: 'Can agents manage property listings?',
    answer:
      'The property services are designed to help agents organise and manage listing-related information through a connected platform.',
  },
  {
    category: 'Agents',
    question: 'Does the platform support property bidding?',
    answer:
      'Way 2 Soft includes a property bidding application concept designed to support a structured digital bidding experience.',
  },
  {
    category: 'Payments & Security',
    question: 'Is my information secure?',
    answer:
      'Security is an important part of the platform design. Specific security controls, data handling practices, and privacy commitments should be reviewed in the official security and privacy documentation.',
  },
  {
    category: 'Payments & Security',
    question: 'How are payments handled?',
    answer:
      'Payment methods and processing arrangements depend on the services enabled within the platform. Please contact the support team for confirmed payment information.',
  },
  {
    category: 'Payments & Security',
    question: 'Where can I read the privacy policy?',
    answer:
      'Please refer to the official Privacy Policy page for information about data collection, processing, and privacy practices once it is published.',
  },
]

export default function FAQs() {
  const [activeCategory, setActiveCategory] = useState('General')
  const [openIndex, setOpenIndex] = useState(0)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === 'All' || faq.category === activeCategory

    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <main className="min-h-screen bg-white text-[#101B32]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/80">
            <MessageCircle size={16} />
            Help & Support
          </span>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Frequently Asked
            <span className="block text-[#E54B6B]">Questions</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            Find answers to common questions about Way 2 Soft, our property
            applications, and the connected property experience.
          </p>

          <div className="mx-auto mt-10 flex max-w-2xl items-center gap-3 rounded-2xl bg-white p-2 shadow-2xl">
            <Search className="ml-3 shrink-0 text-gray-400" size={22} />

            <input
              type="text"
              placeholder="Search your questions..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setActiveCategory('All')
                setOpenIndex(0)
              }}
              className="w-full border-0 bg-transparent px-2 py-3 text-sm text-[#101B32] outline-none placeholder:text-gray-400"
            />

            <button
              type="button"
              className="rounded-xl bg-[#C8103E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A80D34]"
            >
              Search
            </button>
          </div>

          <p className="mt-5 text-sm text-white/50">
            Explore answers by category or search for a specific topic.
          </p>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Knowledge Centre
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              How can we help you?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
              Browse our frequently asked questions to find the information
              you need.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[280px_1fr]">

            {/* CATEGORY SIDEBAR */}
            <aside>
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-400">
                Categories
              </h3>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    setActiveCategory('All')
                    setOpenIndex(0)
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-4 text-left text-sm font-semibold transition ${
                    activeCategory === 'All'
                      ? 'bg-[#C8103E] text-white shadow-lg shadow-red-900/10'
                      : 'bg-gray-50 text-[#101B32] hover:bg-gray-100'
                  }`}
                >
                  <HelpCircle size={19} />
                  All Questions
                </button>

                {categories.map((category) => {
                  const Icon = category.icon

                  return (
                    <button
                      key={category.name}
                      onClick={() => {
                        setActiveCategory(category.name)
                        setOpenIndex(0)
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-4 text-left text-sm font-semibold transition ${
                        activeCategory === category.name
                          ? 'bg-[#C8103E] text-white shadow-lg shadow-red-900/10'
                          : 'bg-gray-50 text-[#101B32] hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={19} />
                      {category.name}
                    </button>
                  )
                })}
              </div>

              <div className="mt-8 rounded-2xl bg-[#101B32] p-6 text-white">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8103E]">
                  <Headphones size={22} />
                </div>

                <h3 className="text-lg font-bold">Need more help?</h3>

                <p className="mt-2 text-sm leading-6 text-white/60">
                  Our team can help you with additional questions.
                </p>

                <Link
                  to="/about/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#F06A86] hover:text-white"
                >
                  Contact Support <ArrowRight size={16} />
                </Link>
              </div>
            </aside>

            {/* QUESTIONS */}
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold">
                    {activeCategory === 'All'
                      ? 'All Questions'
                      : activeCategory}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {filteredFaqs.length} questions available
                  </p>
                </div>

                <span className="rounded-full bg-red-50 px-4 py-2 text-xs font-bold text-[#C8103E]">
                  WAY 2 SOFT SUPPORT
                </span>
              </div>

              <div className="space-y-4">
                {filteredFaqs.length > 0 ? (
                  filteredFaqs.map((faq, index) => (
                    <div
                      key={faq.question}
                      className={`overflow-hidden rounded-2xl border transition ${
                        openIndex === index
                          ? 'border-[#C8103E]/30 bg-white shadow-lg shadow-gray-200/60'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <button
                        onClick={() =>
                          setOpenIndex(openIndex === index ? -1 : index)
                        }
                        className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                              openIndex === index
                                ? 'bg-[#C8103E] text-white'
                                : 'bg-gray-100 text-gray-500'
                            }`}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <span className="font-semibold leading-7 text-[#101B32]">
                            {faq.question}
                          </span>
                        </div>

                        <ChevronDown
                          size={20}
                          className={`shrink-0 transition-transform duration-300 ${
                            openIndex === index
                              ? 'rotate-180 text-[#C8103E]'
                              : 'text-gray-400'
                          }`}
                        />
                      </button>

                      {openIndex === index && (
                        <div className="px-6 pb-6 pl-[4.5rem]">
                          <div className="border-t border-gray-100 pt-5">
                            <p className="text-sm leading-8 text-gray-500">
                              {faq.answer}
                            </p>

                            <span className="mt-4 inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-[#C8103E]">
                              {faq.category}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-16 text-center">
                    <Search
                      size={35}
                      className="mx-auto text-gray-300"
                    />

                    <h3 className="mt-4 text-lg font-bold">
                      No questions found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Try another search term or select a different category.
                    </p>

                    <button
                      onClick={() => {
                        setSearchTerm('')
                        setActiveCategory('All')
                        setOpenIndex(0)
                      }}
                      className="mt-5 rounded-lg bg-[#C8103E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A80D34]"
                    >
                      Clear Search
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECURITY BANNER */}
      <section className="bg-gray-50 px-6 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 rounded-3xl bg-white p-8 shadow-sm md:flex-row md:p-12">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-[#C8103E]">
            <ShieldCheck size={32} />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold">
              Your property journey, made simpler.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500">
              Discover a connected way to explore property services and
              manage your property-related activities.
            </p>
          </div>

          <Link
            to="/platform"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C8103E] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#A80D34]"
          >
            Explore Platform <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#101B32] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E54B6B]">
            Still have questions?
          </span>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            We're here to help you.
          </h2>

          <p className="mt-5 leading-7 text-white/60">
            Can't find the answer you're looking for? Get in touch with our
            team for further assistance.
          </p>

          <Link
            to="/about/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A80D34]"
          >
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  )
}