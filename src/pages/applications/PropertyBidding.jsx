import React from "react";
import { Link } from "react-router-dom";
import {
  Gavel,
  ShieldCheck,
  BadgeCheck,
  FileCheck,
  Users,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  ClipboardCheck,
  TrendingUp,
  Landmark,
} from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "Licensed Agent Access",
    description:
      "Provide a dedicated bidding environment for eligible licensed PSRA property agents.",
  },
  {
    icon: Gavel,
    title: "Digital Property Bidding",
    description:
      "Manage property listings and capture buyer offers through a structured digital process.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Buyer Information",
    description:
      "Collect relevant buyer information and supporting proof-of-funds documentation securely.",
  },
  {
    icon: FileCheck,
    title: "Auditable Records",
    description:
      "Maintain traceable records of offers, communications and important bidding activities.",
  },
  {
    icon: MessageCircle,
    title: "Secure Communication",
    description:
      "Support organized communication between authorized agents and prospective buyers.",
  },
  {
    icon: LockKeyhole,
    title: "Controlled Access",
    description:
      "Protect sensitive bidding information through appropriate access permissions.",
  },
];

const biddingSteps = [
  {
    number: "01",
    title: "Agent Registration",
    description:
      "Eligible property agents access the portal through the required registration process.",
  },
  {
    number: "02",
    title: "Property Listing",
    description:
      "Authorized agents publish property information for digital bidding.",
  },
  {
    number: "03",
    title: "Buyer Offers",
    description:
      "Prospective buyers submit offers and supporting information.",
  },
  {
    number: "04",
    title: "Offer Management",
    description:
      "Agents review and manage offers with traceable activity records.",
  },
];

export default function PropertyBidding() {
  return (
    <div className="bg-white text-[#051230]">

      {/* Hero */}

      <section className="relative overflow-hidden bg-[#051230] px-6 py-24 text-white md:py-32">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#CC1236]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-300">
              <ShieldCheck size={16} className="text-[#CC1236]" />
              Licensed Property Bidding
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
              Licensed Property
              <span className="block text-[#CC1236]">
                Bidding Portal.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              A structured digital bidding environment designed
              exclusively for licensed PSRA property agents.
              Manage listings, capture buyer offers and maintain
              transparent, traceable bidding activities.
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
                  Bidding Workspace
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  Property Offer Management
                </h3>
              </div>

              <Gavel
                size={35}
                className="text-[#CC1236]"
              />

            </div>

            <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5">

              <div className="flex items-center gap-3">

                <Landmark
                  size={23}
                  className="text-[#CC1236]"
                />

                <span className="font-semibold">
                  Licensed Agent Portal
                </span>

              </div>

              <div className="mt-6 space-y-4">

                {[
                  "Agent authorization",
                  "Property listing",
                  "Buyer offer submission",
                  "Proof-of-funds documentation",
                ].map((item, index) => (

                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      size={19}
                      className="text-emerald-400"
                    />

                    <span className="text-sm text-slate-300">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </div>

            <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#CC1236]/10 p-4">

              <LockKeyhole
                size={21}
                className="text-[#CC1236]"
              />

              <span className="text-sm font-medium">
                Restricted access environment
              </span>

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
            A More Structured Approach
            <span className="text-[#CC1236]"> to Property Bidding.</span>
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Bring property listings, buyer offers, verification
            documents and agent communication into a controlled
            digital bidding workflow designed for licensed
            property professionals.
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
              Secure & Transparent
              <span className="text-[#CC1236]"> Bidding Operations.</span>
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


      {/* Bidding Workflow */}

      <section className="px-6 py-20 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              Bidding Process
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              From Property Listing
              <span className="text-[#CC1236]"> to Offer Management.</span>
            </h2>

          </div>

          <div className="grid gap-7 md:grid-cols-4">

            {biddingSteps.map((step, index) => (

              <div
                key={index}
                className="rounded-2xl border border-slate-200 p-7"
              >

                <span className="text-4xl font-bold text-[#CC1236]">
                  {step.number}
                </span>

                <h3 className="mt-6 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* Security */}

      <section className="bg-slate-50 px-6 py-20 md:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              Trust & Transparency
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Every Offer.
              <span className="text-[#CC1236]"> Every Record.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Maintain organized bidding activities with controlled
              access, documented offers and traceable communication.
              Support property professionals with a more transparent
              digital process.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Licensed agent access controls",
                "Secure buyer information",
                "Proof-of-funds document collection",
                "Auditable offer records",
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

            <ShieldCheck
              size={45}
              className="text-[#CC1236]"
            />

            <h3 className="mt-6 text-2xl font-bold">
              Built Around Accountability
            </h3>

            <p className="mt-4 leading-8 text-slate-400">
              A structured environment for managing sensitive
              property bidding information and important
              transaction activities.
            </p>

            <div className="mt-8 space-y-5">

              {[
                {
                  icon: BadgeCheck,
                  text: "Authorized agent participation",
                },
                {
                  icon: LockKeyhole,
                  text: "Controlled information access",
                },
                {
                  icon: ClipboardCheck,
                  text: "Traceable bidding activities",
                },
                {
                  icon: Users,
                  text: "Organized buyer interactions",
                },
              ].map((item, index) => {

                const Icon = item.icon;

                return (

                  <div key={index} className="flex items-center gap-4">

                    <Icon
                      size={22}
                      className="text-[#CC1236]"
                    />

                    <span className="text-sm text-slate-200">
                      {item.text}
                    </span>

                  </div>

                );

              })}

            </div>

          </div>

        </div>

      </section>


      

    </div>
  );
}