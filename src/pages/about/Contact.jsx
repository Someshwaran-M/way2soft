import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Send,
  MessageSquare,
  Headphones,
  Globe2,
  CheckCircle2,
  Building2,
} from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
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

    // Frontend demonstration only.
    // Connect this form to your backend API before publishing.
    console.log('Contact form data:', formData)

    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    })
  }

  const contactDetails = [
    {
      icon: Mail,
      title: 'Email Us',
      value: 'info@way2soft.com',
      description: 'Send us your enquiries.',
      href: 'mailto:info@way2soft.com',
    },
    {
      icon: Phone,
      title: 'Call Us',
      value: '+353 XX XXX XXXX',
      description: 'Speak with our team.',
      href: 'tel:+353000000000',
    },
    {
      icon: MapPin,
      title: 'Our Location',
      value: 'Ireland',
      description: 'Connect with our team.',
      href: null,
    },
  ]

  return (
    <main className="min-h-screen bg-white text-[#101B32]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101B32] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8103E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/80">
              <MessageSquare size={17} />
              Contact Way 2 Soft
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
              Let's Start a
              <span className="block text-[#E54B6B]">
                Conversation.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
              Have a question, need assistance, or want to explore our
              property technology platform? We'd love to hear from you.
            </p>

            <div className="mt-9 flex flex-wrap gap-5 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#E54B6B]" />
                General Enquiries
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#E54B6B]" />
                Platform Information
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#E54B6B]" />
                Support
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">

          {contactDetails.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-[#C8103E]/30 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#C8103E] transition group-hover:bg-[#C8103E] group-hover:text-white">
                  <Icon size={25} />
                </div>

                <h3 className="mt-6 text-lg font-bold">
                  {item.title}
                </h3>

                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-2 inline-block font-semibold text-[#C8103E] hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 font-semibold text-[#C8103E]">
                    {item.value}
                  </p>
                )}

                <p className="mt-2 text-sm text-gray-500">
                  {item.description}
                </p>
              </div>
            )
          })}

        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">

          {/* LEFT INFORMATION */}
          <div className="rounded-3xl bg-[#101B32] p-8 text-white md:p-10">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F06A86]">
              Get In Touch
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
              How can we
              <span className="block text-[#E54B6B]">
                help you?
              </span>
            </h2>

            <p className="mt-5 leading-8 text-white/60">
              Whether you're exploring our platform, looking for
              information about our applications, or have a general
              enquiry, send us a message.
            </p>

            <div className="mt-10 space-y-7">

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F06A86]">
                  <Headphones size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">Customer Support</h3>
                  <p className="mt-1 text-sm leading-6 text-white/50">
                    Get assistance with your questions and enquiries.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F06A86]">
                  <Building2 size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">Business Enquiries</h3>
                  <p className="mt-1 text-sm leading-6 text-white/50">
                    Connect with us to discuss business opportunities.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F06A86]">
                  <Globe2 size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">Platform Information</h3>
                  <p className="mt-1 text-sm leading-6 text-white/50">
                    Learn more about our connected property applications.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-12 border-t border-white/10 pt-7">
              <p className="text-sm text-white/40">
                Want to learn more about our platform?
              </p>

              <Link
                to="/platform"
                className="mt-3 inline-flex items-center gap-2 font-semibold text-[#F06A86] hover:gap-4"
              >
                Explore Platform <ArrowRight size={17} />
              </Link>
            </div>

          </div>

          {/* FORM */}
          <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm md:p-10">

            <div className="mb-8">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
                Send a Message
              </span>

              <h2 className="mt-3 text-3xl font-bold">
                We'd love to hear from you.
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Complete the form below and share your enquiry with us.
              </p>
            </div>

            {submitted && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                <CheckCircle2 size={20} className="shrink-0" />

                <div>
                  <p className="font-bold">Form submitted locally.</p>
                  <p className="mt-1">
                    Connect the form to your backend to deliver messages
                    to the Way 2 Soft team.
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
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition focus:border-[#C8103E] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition focus:border-[#C8103E] focus:bg-white"
                  />
                </div>

              </div>

              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+353 ..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition focus:border-[#C8103E] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Subject *
                  </label>

                  <select
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition focus:border-[#C8103E] focus:bg-white"
                  >
                    <option value="">Select a subject</option>
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Platform Information">Platform Information</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="Business Enquiry">Business Enquiry</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  required
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm outline-none transition focus:border-[#C8103E] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A80D34]"
              >
                Send Message <Send size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-gray-400">
                By submitting this form, you agree that your information
                may be used to respond to your enquiry. Add a link to
                your published Privacy Policy here.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-10 md:grid-cols-2">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C8103E]">
                Find Us
              </span>

              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Connecting from Ireland.
              </h2>

              <p className="mt-5 leading-8 text-gray-500">
                Way 2 Soft is focused on the Ireland property market.
                Contact our team to learn more about the platform and
                its services.
              </p>

              <div className="mt-8 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#C8103E]">
                  <MapPin size={23} />
                </div>

                <div>
                  <h3 className="font-bold">Ireland</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Location details to be confirmed.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#C8103E]">
                  <Clock size={23} />
                </div>

                <div>
                  <h3 className="font-bold">Business Hours</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Please contact us for availability.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl bg-[#101B32] p-10 text-center text-white">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#C8103E]/20 text-[#F06A86]">
                <Globe2 size={40} />
              </div>

              <h3 className="mt-7 text-2xl font-bold">
                Way 2 Soft
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-7 text-white/55">
                A connected property technology experience designed
                around the needs of the property ecosystem.
              </p>

              <Link
                to="/about/company"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-[#F06A86] hover:gap-4"
              >
                About Our Company <ArrowRight size={17} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="bg-[#101B32] px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">

          <h2 className="text-3xl font-bold">
            Looking for quick answers?
          </h2>

          <p className="mt-4 leading-7 text-white/60">
            Explore our frequently asked questions for more information
            about Way 2 Soft.
          </p>

          <Link
            to="/resources/faqs"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#C8103E] px-7 py-4 font-semibold text-white transition hover:bg-[#A80D34]"
          >
            Explore FAQs <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  )
}