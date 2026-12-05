import React from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Users,
  BrainCircuit,
  UserCheck,
  Filter,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  ClipboardList,
  Target,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Dedicated Buyer CRM",
    description:
      "Organize buyer profiles, contact details, preferences and property interests.",
  },
  {
    icon: BrainCircuit,
    title: "AI Listing Templates",
    description:
      "Create engaging property marketing content with AI-assisted listing templates.",
  },
  {
    icon: Filter,
    title: "Automated Lead Filtering",
    description:
      "Organize incoming enquiries and identify relevant prospective buyers.",
  },
  {
    icon: MessageSquare,
    title: "Buyer Communication",
    description:
      "Manage buyer interactions and maintain organized communication records.",
  },
  {
    icon: TrendingUp,
    title: "Sales Pipeline Tracking",
    description:
      "Track buyer progress from the first enquiry through sale agreed.",
  },
  {
    icon: ClipboardList,
    title: "Property Marketing Tools",
    description:
      "Connect property listing information with buyer relationship management.",
  },
];

const stages = [
  {
    number: "01",
    title: "Buyer Enquiry",
    description:
      "Capture prospective buyer details and property interests.",
  },
  {
    number: "02",
    title: "Lead Qualification",
    description:
      "Organize and review buyer information and requirements.",
  },
  {
    number: "03",
    title: "Buyer Engagement",
    description:
      "Manage communications, follow-ups and property discussions.",
  },
  {
    number: "04",
    title: "Sale Agreed",
    description:
      "Track progress through the sales pipeline.",
  },
];

export default function HouseSalesCRM() {
  return (
    <div className="bg-white text-[#051230]">

      {/* Hero */}

      <section className="relative overflow-hidden bg-[#051230] px-6 py-24 text-white md:py-32">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#CC1236]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-300">
              <Building2 size={16} className="text-[#CC1236]" />
              Property Sales Management
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
              House Sales Portal
              <span className="block text-[#CC1236]">
                & Buyer CRM.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Connect property marketing with intelligent buyer
              relationship management. Organize enquiries,
              manage leads and follow the sales journey in one place.
            </p>

            <Link
              to="/about/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#CC1236] px-7 py-4 font-semibold transition hover:bg-white hover:text-[#051230]"
            >
              Talk to Our Team
              <ArrowRight size={19} />
            </Link>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur-xl md:p-10">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-400">
                  Buyer CRM Dashboard
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  Sales Pipeline
                </h3>
              </div>

              <TrendingUp
                size={34}
                className="text-[#CC1236]"
              />

            </div>

            <div className="mt-8 space-y-4">

              {[
                { name: "New Enquiries", count: "01" },
                { name: "Qualified Buyers", count: "02" },
                { name: "Property Discussions", count: "03" },
                { name: "Sale Agreed", count: "04" },
              ].map((item, index) => (

                <div
                  key={index}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-5"
                >

                  <span className="text-sm font-medium">
                    {item.name}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#CC1236] text-sm font-bold">
                    {item.count}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* Overview */}

      <section className="px-6 py-20 md:py-28">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
            Application Overview
          </span>

          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Turn Property Enquiries
            <span className="text-[#CC1236]"> Into Relationships.</span>
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Manage the complete buyer journey through a connected
            property sales portal and CRM. Keep buyer information
            organized, improve follow-ups and maintain visibility
            throughout the sales process.
          </p>

        </div>

      </section>


      {/* Features */}

      <section className="bg-slate-50 px-6 py-20 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              Key Capabilities
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Everything to Manage
              <span className="text-[#CC1236]"> Property Sales.</span>
            </h2>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((item, index) => {

              const Icon = item.icon;

              return (

                <div
                  key={index}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:border-[#CC1236]/40 hover:shadow-xl"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#051230] text-white transition group-hover:bg-[#CC1236]">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>


      {/* Buyer journey */}

      <section className="px-6 py-20 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              Buyer Journey
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              From First Enquiry
              <span className="text-[#CC1236]"> to Sale Agreed.</span>
            </h2>

          </div>

          <div className="grid gap-7 md:grid-cols-4">

            {stages.map((stage, index) => (

              <div
                key={index}
                className="rounded-2xl border border-slate-200 p-7"
              >

                <span className="text-4xl font-bold text-[#CC1236]">
                  {stage.number}
                </span>

                <h3 className="mt-6 text-xl font-bold">
                  {stage.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {stage.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* Benefits */}

      <section className="bg-slate-50 px-6 py-20 md:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              Better Buyer Management
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Keep Every Buyer
              <span className="text-[#CC1236]"> Journey Organized.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Give estate agencies a structured way to manage
              prospective buyers, property interests, sales
              activities and important follow-ups.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Centralized buyer information",
                "Organized enquiry management",
                "Structured sales pipeline",
                "Connected property marketing",
              ].map((item, index) => (

                <div key={index} className="flex items-center gap-3">

                  <CheckCircle2
                    size={20}
                    className="text-[#CC1236]"
                  />

                  <span className="text-slate-700">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

          <div className="rounded-3xl bg-[#051230] p-8 text-white md:p-10">

            <Target
              size={42}
              className="text-[#CC1236]"
            />

            <h3 className="mt-6 text-2xl font-bold">
              Connected Sales Operations
            </h3>

            <p className="mt-4 leading-8 text-slate-400">
              Bring property information, buyer details and
              sales activities together in a structured workspace.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Buyer relationship management",
                "Lead qualification",
                "Sales activity tracking",
                "Property enquiry management",
              ].map((item, index) => (

                <div key={index} className="flex items-center gap-3">

                  <CheckCircle2
                    size={19}
                    className="text-[#CC1236]"
                  />

                  <span className="text-sm text-slate-200">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      

    </div>
  );
}