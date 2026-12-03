import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown
} from 'lucide-react'

const navigation = [
  {
    name: 'Home',
    path: '/',
    items: [
      { name: 'Overview', path: '/' }
    ]
  },
  {
    name: 'Platform',
    items: [
      { name: 'Platform Overview', path: '/platform' },
      { name: 'Features', path: '/platform/features' },
      { name: 'How It Works', path: '/platform/how-it-works' }
    ]
  },
  {
    name: 'Solutions',
    items: [
      { name: 'For Tenants', path: '/solutions/tenants' },
      { name: 'For Landlords', path: '/solutions/landlords' },
      { name: 'For Agents', path: '/solutions/agents' }
    ]
  },
  {
    name: 'Applications',
    items: [
      { name: 'Rental Management', path: '/applications/rental-management' },
      { name: 'Property Sales', path: '/applications/property-sales' },
      { name: 'Property Bidding', path: '/applications/bidding' }
    ]
  },
  {
    name: 'Resources',
    items: [
      { name: 'Help Center', path: '/resources/help-center' },
      { name: 'FAQs', path: '/resources/faqs' },
      { name: 'Guides', path: '/resources/guides' }
    ]
  },
  {
    name: 'About Us',
    items: [
      { name: 'Company', path: '/about/company' },
      { name: 'Contact', path: '/about/contact' }
    ]
  }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [mobileDropdown, setMobileDropdown] = useState(null)

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-10">

      <nav className="relative mx-auto flex max-w-[1440px] items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-5 py-3 shadow-[0_8px_35px_rgba(15,23,42,0.06)] md:px-7">

        {/* LOGO */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src="/logo-bg.png"
            alt="Way 2 Soft"
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-1 lg:flex">

          {navigation.map((nav) => (
            <div key={nav.name} className="group relative">

              <Link
                to={nav.path || nav.items[0].path}
                className="flex items-center gap-1.5 rounded-full px-4 py-3 text-[14px] font-semibold text-slate-700 transition-all duration-300 hover:bg-rose-50 hover:text-[#C8103E]"
              >
                {nav.name}

                {nav.items.length > 1 && (
                  <ChevronDown
                    size={15}
                    className="transition-transform duration-300 group-hover:rotate-180"
                  />
                )}
              </Link>

              {/* DROPDOWN */}
              {nav.items.length > 1 && (
                <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-3 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

                  <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-[0_15px_45px_rgba(15,23,42,0.12)]">

                    <div className="mb-2 px-3 py-2">
                      <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#C8103E]">
                        Explore {nav.name}
                      </p>
                    </div>

                    {nav.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="group/item flex items-center justify-between rounded-xl px-3 py-3 text-[13px] font-medium text-slate-600 transition-all duration-200 hover:bg-rose-50 hover:text-[#C8103E]"
                      >
                        {item.name}

                        <ArrowUpRight
                          size={15}
                          className="opacity-0 transition-all group-hover/item:translate-x-1 group-hover/item:opacity-100"
                        />
                      </Link>
                    ))}

                  </div>
                </div>
              )}

            </div>
          ))}

        </div>

        {/* CTA BUTTON */}
        <Link
          to="/about/talktoourteam"
          className="hidden items-center gap-3 rounded-full bg-gradient-to-r from-[#D71945] to-[#B90E38] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-rose-900/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:flex"
        >
          Talk to our team

          <ArrowUpRight size={18} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#101B32] transition hover:bg-rose-50 hover:text-[#C8103E] lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* MOBILE NAVIGATION */}
        <div
          className={`absolute left-0 right-0 top-[calc(100%+12px)] max-h-[80vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl transition-all duration-300 lg:hidden ${
            open
              ? 'visible translate-y-0 opacity-100'
              : 'invisible pointer-events-none -translate-y-3 opacity-0'
          }`}
        >

          {navigation.map((nav) => (
            <div key={nav.name} className="border-b border-slate-100 last:border-0">

              <div className="flex items-center justify-between">

                <Link
                  to={nav.path || nav.items[0].path}
                  onClick={() => setOpen(false)}
                  className="flex-1 py-4 text-sm font-semibold text-slate-700 hover:text-[#C8103E]"
                >
                  {nav.name}
                </Link>

                {nav.items.length > 1 && (
                  <button
                    onClick={() =>
                      setMobileDropdown(
                        mobileDropdown === nav.name ? null : nav.name
                      )
                    }
                    className="p-3 text-slate-500"
                    aria-label={`Toggle ${nav.name} submenu`}
                  >
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${
                        mobileDropdown === nav.name ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                )}

              </div>

              {/* MOBILE DROPDOWN */}
              {nav.items.length > 1 && (
                <div
                  className={`grid transition-all duration-300 ${
                    mobileDropdown === nav.name
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">

                    {nav.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-lg px-4 py-3 text-[13px] text-slate-500 transition hover:bg-rose-50 hover:text-[#C8103E]"
                      >
                        {item.name}
                        <ArrowUpRight size={15} />
                      </Link>
                    ))}

                  </div>
                </div>
              )}

            </div>
          ))}

          <Link
            to="/about/contact"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-3 rounded-full bg-[#C8103E] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#A90D34]"
          >
            Talk to our team
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </nav>
    </header>
  )
}