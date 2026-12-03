import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
  Send,
  Globe,
  ShieldCheck
} from 'lucide-react'

import { Link } from 'react-router-dom'
import { useState } from 'react'

const footerLinks = [
  {
    title: 'Platform',
    links: [
      { name: 'Platform Overview', path: '/platform' },
      { name: 'Features', path: '/platform/features' },
      { name: 'How It Works', path: '/platform/how-it-works' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { name: 'For Tenants', path: '/solutions/tenants' },
      { name: 'For Landlords', path: '/solutions/landlords' },
      { name: 'For Agents', path: '/solutions/agents' },
    ],
  },
  {
    title: 'Applications',
    links: [
      { name: 'Rental Management', path: '/applications/rental-management' },
      { name: 'Property Sales', path: '/applications/property-sales' },
      { name: 'Property Bidding', path: '/applications/bidding' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Help Centre', path: '/resources/help-centre' },
      { name: 'FAQs', path: '/resources/faqs' },
      { name: 'Guides', path: '/resources/guides' },
    ],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()

    if (!email.trim()) return

    alert('Thank you for subscribing!')

    setEmail('')
  }

  return (
    <footer className="relative overflow-hidden bg-[#101B32] text-white">

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C8103E]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 pt-20 lg:px-12">

        {/* TOP SECTION */}
        <div className="grid gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">

          {/* BRAND */}
          <div className="lg:col-span-4">

            <Link to="/" className="inline-flex items-center">
              <img
                src="/logo-bg.png"
                alt="Way 2 Soft"
                className="h-16 w-auto object-contain"
              />
            </Link>

            <p className="mt-7 max-w-sm text-[14px] leading-8 text-slate-400">
              Connecting tenants, landlords, property agents and property
              services through one intelligent and connected property
              technology ecosystem.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-8 flex items-center gap-3">

              {[
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Twitter, href: '#', label: 'Twitter' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8103E] hover:bg-[#C8103E] hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}

            </div>

          </div>

          {/* NAVIGATION LINKS */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-5">

            {footerLinks.map((section) => (
              <div key={section.title}>

                <h3 className="mb-7 text-sm font-bold tracking-wide text-white">
                  {section.title}
                </h3>

                <ul className="space-y-4">

                  {section.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="group inline-flex items-center gap-1 text-[13px] text-slate-400 transition-colors duration-300 hover:text-[#F04468]"
                      >
                        {link.name}

                        <ArrowUpRight
                          size={12}
                          className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}

                </ul>

              </div>
            ))}

          </div>

          {/* CONTACT */}
          <div className="lg:col-span-3">

            <h3 className="mb-7 text-sm font-bold text-white">
              Get in Touch
            </h3>

            <div className="space-y-5">

              <a
                href="mailto:info@way2soft.com"
                className="flex items-start gap-3 text-[13px] text-slate-400 transition hover:text-white"
              >
                <Mail size={18} className="shrink-0 text-[#F04468]" />
                info@way2soft.com
              </a>

              <a
                href="tel:+353000000000"
                className="flex items-start gap-3 text-[13px] text-slate-400 transition hover:text-white"
              >
                <Phone size={18} className="shrink-0 text-[#F04468]" />
                +353 XX XXX XXXX
              </a>

              <div className="flex items-start gap-3 text-[13px] leading-6 text-slate-400">
                <MapPin size={18} className="mt-1 shrink-0 text-[#F04468]" />
                Ireland
              </div>

            </div>

            <Link
              to="/about/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#C8103E] px-6 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#E31846]"
            >
              Contact Our Team
              <ArrowUpRight size={16} />
            </Link>

          </div>

        </div>

        {/* NEWSLETTER SECTION */}
        <div className="grid gap-8 border-b border-white/10 py-12 md:grid-cols-2 md:items-center">

          <div>
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#F04468]">
              Stay Connected
            </span>

            <h3 className="mt-3 text-2xl font-bold text-white md:text-3xl">
              Insights for a smarter property future.
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Get updates, product news and property technology insights.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col gap-3 sm:flex-row"
          >

            <div className="flex flex-1 items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-4 focus-within:border-[#C8103E]">

              <Mail size={18} className="shrink-0 text-slate-400" />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />

            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-3 rounded-full bg-[#C8103E] px-7 py-4 text-sm font-bold text-white transition-all hover:bg-[#E31846]"
            >
              Subscribe
              <Send size={16} />
            </button>

          </form>

        </div>

        {/* TRUST SECTION */}
        <div className="flex flex-col items-center justify-between gap-5 border-b border-white/10 py-8 sm:flex-row">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-[#F04468]">
              <ShieldCheck size={21} />
            </div>

            <div>
              <p className="text-xs font-bold text-white">
                Built Around Trust & Security
              </p>

              <p className="mt-1 text-[11px] text-slate-500">
                A connected property technology ecosystem.
              </p>
            </div>

          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Globe size={16} className="text-[#F04468]" />
            Connecting Property. Simplifying Experiences.
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Way 2 Soft. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">

            <Link
              to="/privacy-policy"
              className="text-xs text-slate-400 transition hover:text-[#F04468]"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-xs text-slate-400 transition hover:text-[#F04468]"
            >
              Terms & Conditions
            </Link>

            <Link
              to="/about/contact"
              className="text-xs text-slate-400 transition hover:text-[#F04468]"
            >
              Contact
            </Link>

          </div>

        </div>

      </div>

    </footer>
  )
}
