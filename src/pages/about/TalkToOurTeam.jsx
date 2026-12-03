import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MessageCircle,
  Headphones,
  BriefcaseBusiness,
  Building2,
  Users,
  Mail,
  Phone,
  ArrowRight,
  Send,
  CheckCircle2,
  CalendarDays,
  Globe2,
  Handshake,
} from 'lucide-react'

const enquiryTypes = [
  {
    icon: Building2,
    title: 'Property Solutions',
    description: 'Explore our property technology applications.',
  },
  {
    icon: Handshake,
    title: 'Business Partnerships',
    description: 'Discuss collaboration and business opportunities.',
  },
  {
    icon: Headphones,
    title: 'General Support',
    description: 'Get assistance with your questions and enquiries.',
  },
]

export default function TalkToOurTeam() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    enquiryType: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Connect this form to your Java backend API.
    console.log('Team enquiry:', formData)

    setSubmitted(true)

    setFormData({
      name: '',
      email: '',
      company: '',
      enquiryType: '',
      message: '',
    })
  }

  return (
    <main className="min-h-screen bg-white text-[#101B32]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/80">
              <MessageCircle size={17} />
              Let's Connect
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
              Talk to Our
              <span className="block text-[#E54B6B]">
                Team.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
              Every great connection starts with a conversation.
              Tell us what you're looking for, and let's explore
              how Way 2 Soft can support your property technology journey.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#team-enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A80D34]"
              >
                Start a Conversation <ArrowRight size={18} />
              </a>

              <Link
                to="/platform"
                className="rounded-xl border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Platform
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
            We're Ready to Listen
          </span>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            How can our team help?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-500">
            Whether you are exploring our platform, interested in
            working together, or need more information, choose the
            area that best matches your enquiry.
          </p>

        </div>
      </section>

      {/* ENQUIRY OPTIONS */}
      <section className="px-6 pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">

          {enquiryTypes.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C8103E]/30 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#C8103E] transition group-hover:bg-[#C8103E] group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="mt-7 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {item.description}
                </p>

                <a
                  href="#team-enquiry"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#C8103E]"
                >
                  Talk to Us
                  <ArrowRight size={17} className="transition group-hover:translate-x-2" />
                </a>
              </div>
            )
          })}

        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="team-enquiry"
        className="scroll-mt-24 bg-gray-50 px-6 py-20 md:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">

          {/* LEFT CONTENT */}
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
              Get in Touch
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Let's discuss
              <span className="block text-[#C8103E]">
                what's possible.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Share a little about your requirements. Our team can
              review your enquiry and help direct it to the right
              contact.
            </p>

            <div className="mt-10 space-y-7">

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#C8103E]">
                  <Mail size={23} />
                </div>

                <div>
                  <h3 className="font-bold">Email Enquiries</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    info@way2soft.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#C8103E]">
                  <Globe2 size={23} />
                </div>

                <div>
                  <h3 className="font-bold">Our Market</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Ireland
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#C8103E]">
                  <Users size={23} />
                </div>

                <div>
                  <h3 className="font-bold">Our Approach</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    People, property and connected technology.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-12 rounded-2xl bg-[#101B32] p-7 text-white">
              <div className="flex items-center gap-3">
                <CalendarDays className="text-[#F06A86]" size={23} />
                <h3 className="font-bold">Planning a Discussion?</h3>
              </div>

              <p className="mt-3 text-sm leading-7 text-white/60">
                Tell us about your requirements through the enquiry
                form. Meeting arrangements can be discussed with
                the team.
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm md:p-10">

            <div className="mb-8">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
                Team Enquiry
              </span>

              <h3 className="mt-3 text-2xl font-bold md:text-3xl">
                Start a conversation
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Fill in your details and tell us how we can help.
              </p>
            </div>

            {submitted && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                <CheckCircle2 size={20} className="shrink-0" />

                <div>
                  <p className="font-bold">Demo submission completed.</p>
                  <p className="mt-1">
                    Connect the form to your backend to receive
                    and process enquiries.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition focus:border-[#C8103E] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Work Email *
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition focus:border-[#C8103E] focus:bg-white"
                  />
                </div>

              </div>

              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Company / Organisation
                  </label>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company name"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition focus:border-[#C8103E] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Enquiry Type *
                  </label>

                  <select
                    name="enquiryType"
                    required
                    value={formData.enquiryType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition focus:border-[#C8103E] focus:bg-white"
                  >
                    <option value="">Choose an enquiry</option>
                    <option value="Property Solutions">Property Solutions</option>
                    <option value="Business Partnership">Business Partnership</option>
                    <option value="General Support">General Support</option>
                    <option value="Technical Enquiry">Technical Enquiry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Tell Us More *
                </label>

                <textarea
                  name="message"
                  required
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your requirements or questions..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition focus:border-[#C8103E] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A80D34]"
              >
                Send Enquiry <Send size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-gray-400">
                Your information should be handled according to the
                company's published privacy policy.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#101B32] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8103E]">
            <MessageCircle size={30} />
          </div>

          <h2 className="mt-7 text-3xl font-bold md:text-4xl">
            Better connections start here.
          </h2>

          <p className="mt-5 leading-7 text-white/60">
            Discover how Way 2 Soft brings property services and
            technology together.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/about/company"
              className="rounded-xl bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A80D34]"
            >
              About Our Company
            </Link>

            <Link
              to="/resources/faqs"
              className="rounded-xl border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Visit FAQs
            </Link>
          </div>

        </div>
      </section>

    </main>
  )
}