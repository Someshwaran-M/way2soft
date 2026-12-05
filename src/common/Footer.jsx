import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
  Send,
  Globe,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useState } from "react";

const footerLinks = [
  {
    title: "Home",
    links: [
      { name: "Overview", path: "/" },
    ],
  },
  {
    title: "About",
    links: [
      { name: "Company", path: "/about/company" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { name: "All Solutions", path: "/solutions/solutions" },
    ],
  },
  {
    title: "Platform",
    links: [
      { name: "Platform Overview", path: "/platform#platform-overview" },
      { name: "Features", path: "/platform#features" },
      { name: "How It Works", path: "/platform#how-it-works" },
    ],
  },
  {
    title: "Applications",
    links: [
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
    title: "Resources",
    links: [
      { name: "Help Center", path: "/resources/help-center" },
      { name: "FAQs", path: "/resources/faqs" },
      { name: "Guides", path: "/resources/guides" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-[#101B32] text-white">

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C8103E]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 pt-20 lg:px-12">

        {/* TOP SECTION */}
        <div className="grid gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">

          {/* BRAND */}
          <div className="lg:col-span-3">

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
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Twitter, href: "#", label: "Twitter" },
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

          {/* FOOTER NAVIGATION */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-6">

            {footerLinks.map((section) => (
              <div key={section.title}>

                <h3 className="mb-6 text-sm font-bold tracking-wide text-white">
                  {section.title}
                </h3>

                <ul className="space-y-4">

                  {section.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="group inline-flex items-start gap-1 text-[13px] leading-6 text-slate-400 transition-colors duration-300 hover:text-[#F04468]"
                      >
                        <span>{link.name}</span>

                        <ArrowUpRight
                          size={12}
                          className="mt-1 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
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

       

        {/* TRUST SECTION */}
     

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
  );
}
