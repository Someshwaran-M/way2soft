import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

const navigation = [
  {
    name: "Home",
    path: "/",
    items: [
      { name: "Overview", path: "/" },
    ],
  },

  {
    name: "About",
    path: "/about/company",
    items: [
      {
        name: "Company",
        path: "/about/company",
      },
    ],
  },

  {
    name: "Solutions",
    path: "/solutions",
    items: [
      {
        name: "All Solutions",
        path: "/solutions/solutions",
      },
    ],
  },

  {
    name: "Platform",
    path: "/platform#platform-overview",
    items: [
      {
        name: "Platform Overview",
        path: "/platform#platform-overview",
      },
      {
        name: "Features",
        path: "/platform#features",
      },
      {
        name: "How It Works",
        path: "/platform#how-it-works",
      },
    ],
  },

  {
    name: "Applications",
    path: "/applications#tenant-onboarding",
    items: [
      {
        name: "Tenant Onboarding & Verification",
        path: "/applications#tenant-onboarding",
      },
      {
        name: "Document Management & E-Signing",
        path: "/applications#document-management",
      },
      {
        name: "AI-Powered Home Rental Portal",
        path: "/applications#home-rental-portal",
      },
      {
        name: "House Sales Portal & Buyer CRM",
        path: "/applications#house-sales-crm",
      },
      {
        name: "Licensed Property Bidding Portal",
        path: "/applications#property-bidding",
      },
    ],
  },

  {
    name: "Resources",
    path: "/resources",
    items: [
      {
        name: "Help Center",
        path: "/resources/help-center",
      },
      {
        name: "FAQs",
        path: "/resources/faqs",
      },
      {
        name: "Guides",
        path: "/resources/guides",
      },
    ],
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
    setMobileDropdown(null);
  }, [location.pathname]);

  // Smooth scrolling for Platform and Applications sections
  useEffect(() => {
    const supportedRoutes = ["/platform", "/applications"];

    if (
      !supportedRoutes.includes(location.pathname) ||
      !location.hash
    ) {
      return;
    }

    const sectionId = location.hash.substring(1);

    let attempts = 0;
    let timer;

    const scrollToSection = () => {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        return;
      }

      // Retry until the section is rendered
      if (attempts < 30) {
        attempts++;
        timer = setTimeout(scrollToSection, 100);
      }
    };

    // Wait for the page and its sections to render
    timer = setTimeout(scrollToSection, 100);

    return () => {
      clearTimeout(timer);
    };
  }, [location.pathname, location.hash]);

  const closeMenu = () => {
    setOpen(false);
    setMobileDropdown(null);
  };

  const toggleMobileDropdown = (name) => {
    setMobileDropdown((current) =>
      current === name ? null : name
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-10">
      <nav className="relative mx-auto flex max-w-[1440px] items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-5 py-3 shadow-[0_8px_35px_rgba(15,23,42,0.06)] md:px-7">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
          aria-label="Way 2 Soft Home"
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
            <div
              key={nav.name}
              className="group relative"
            >
              <Link
                to={nav.path || nav.items[0].path}
                className="flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-semibold text-[#051230] transition-all duration-300 hover:bg-rose-50 hover:text-[#CC1236]"
              >
                {nav.name}

                {nav.items.length > 1 && (
                  <ChevronDown
                    size={15}
                    className="transition-transform duration-300 group-hover:rotate-180"
                  />
                )}
              </Link>

              {/* DESKTOP DROPDOWN */}
              {nav.items.length > 1 && (
                <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-3 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-[0_15px_45px_rgba(15,23,42,0.12)]">

                    <div className="mb-2 px-3 py-2">
                      <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#CC1236]">
                        Explore {nav.name}
                      </p>
                    </div>

                    {nav.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="group/item flex items-center justify-between rounded-xl px-3 py-3 text-[13px] font-medium text-slate-600 transition-all duration-200 hover:bg-rose-50 hover:text-[#CC1236]"
                      >
                        <span>{item.name}</span>

                        <ArrowUpRight
                          size={15}
                          className="translate-x-0 opacity-0 transition-all duration-200 group-hover/item:translate-x-1 group-hover/item:opacity-100"
                        />
                      </Link>
                    ))}

                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <Link
          to="/about/contact"
          className="hidden items-center gap-3 rounded-full bg-gradient-to-r from-[#CC1236] to-[#A90D34] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-rose-900/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:flex"
        >
          <span>Let's Connect</span>
          <ArrowUpRight size={18} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#051230] transition-all duration-300 hover:bg-rose-50 hover:text-[#CC1236] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? (
            <X size={23} />
          ) : (
            <Menu size={23} />
          )}
        </button>

        {/* MOBILE NAVIGATION */}
        <div
          className={`absolute left-0 right-0 top-[calc(100%+12px)] z-50 max-h-[80vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl transition-all duration-300 lg:hidden ${
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible pointer-events-none -translate-y-3 opacity-0"
          }`}
        >
          {navigation.map((nav) => (
            <div
              key={nav.name}
              className="border-b border-slate-100 last:border-0"
            >
              <div className="flex items-center justify-between">

                <Link
                  to={nav.path || nav.items[0].path}
                  onClick={closeMenu}
                  className="flex-1 py-4 text-sm font-semibold text-[#051230] transition-colors duration-200 hover:text-[#CC1236]"
                >
                  {nav.name}
                </Link>

                {nav.items.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      toggleMobileDropdown(nav.name)
                    }
                    className="p-3 text-slate-500 transition-colors hover:text-[#CC1236]"
                    aria-label={`Toggle ${nav.name} submenu`}
                    aria-expanded={
                      mobileDropdown === nav.name
                    }
                  >
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${
                        mobileDropdown === nav.name
                          ? "rotate-180"
                          : ""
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
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {nav.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={closeMenu}
                        className="flex items-center justify-between rounded-lg px-4 py-3 text-[13px] text-slate-500 transition-all duration-200 hover:bg-rose-50 hover:text-[#CC1236]"
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* MOBILE CTA */}
          <Link
            to="/about/contact"
            onClick={closeMenu}
            className="mt-4 flex items-center justify-center gap-3 rounded-full bg-[#CC1236] px-5 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#051230]"
          >
            <span>Let's Connect</span>
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </nav>
    </header>
  );
}
