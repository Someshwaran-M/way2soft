import React from "react";
import { Link } from "react-router-dom";
import {
  Home,
  BrainCircuit,
  Image,
  CloudUpload,
  Search,
  Megaphone,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Bot,
  BarChart3,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: CloudUpload,
    title: "Property Media Upload",
    description:
      "Upload property photographs, videos and descriptions through an organized property listing workflow.",
  },
  {
    icon: BrainCircuit,
    title: "AI Listing Generation",
    description:
      "Generate structured and engaging property descriptions using AI-assisted content generation.",
  },
  {
    icon: Megaphone,
    title: "Marketing Distribution",
    description:
      "Support property promotion through social media and digital marketing channels.",
  },
  {
    icon: Search,
    title: "SEO-Friendly Listings",
    description:
      "Create search-friendly property content to improve online visibility.",
  },
  {
    icon: Bot,
    title: "Spam & Bot Filtering",
    description:
      "Help identify suspicious enquiries and reduce unwanted automated submissions.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Media Storage",
    description:
      "Organize property images and videos using secure cloud storage infrastructure.",
  },
];

const process = [
  {
    number: "01",
    title: "Upload Property",
    description:
      "Add property information, photographs and videos.",
  },
  {
    number: "02",
    title: "AI Content Creation",
    description:
      "Generate engaging property descriptions and listing content.",
  },
  {
    number: "03",
    title: "Publish & Promote",
    description:
      "Prepare property listings for digital marketing distribution.",
  },
  {
    number: "04",
    title: "Manage Enquiries",
    description:
      "Review incoming property enquiries and filter suspicious submissions.",
  },
];

export default function HomeRentalPortal() {
  return (
    <div className="bg-white text-[#051230]">

      {/* Hero */}

      <section className="relative overflow-hidden bg-[#051230] px-6 py-24 text-white md:py-32">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#CC1236]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-300">
              <Home size={16} className="text-[#CC1236]" />
              Intelligent Property Marketing
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
              AI-Powered
              <span className="block text-[#CC1236]">
                Home Rental Portal.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Transform property marketing with AI-assisted listing
              creation, secure media management, SEO-friendly content
              and intelligent enquiry filtering.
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

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-[#CC1236] p-3">
                <BrainCircuit size={29} />
              </div>

              <div>
                <p className="text-sm text-slate-400">
                  AI Property Assistant
                </p>
                <h3 className="text-xl font-bold">
                  Listing Intelligence
                </h3>
              </div>

            </div>

            <div className="mt-8 rounded-2xl bg-white p-5 text-[#051230]">

              <div className="flex items-center gap-3">

                <Image size={22} className="text-[#CC1236]" />

                <span className="font-bold">
                  Property Listing Preview
                </span>

              </div>

              <div className="mt-5 h-36 rounded-xl bg-gradient-to-br from-slate-200 via-slate-100 to-slate-300 flex items-center justify-center">
                <Home size={45} className="text-slate-400" />
              </div>

              <div className="mt-5 h-3 w-3/4 rounded-full bg-slate-200" />
              <div className="mt-3 h-3 w-full rounded-full bg-slate-100" />
              <div className="mt-3 h-3 w-2/3 rounded-full bg-slate-100" />

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-600">
                <CheckCircle2 size={17} />
                AI-assisted content ready
              </div>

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
            Smarter Property
            <span className="text-[#CC1236]"> Marketing Starts Here.</span>
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Simplify how landlords and letting agents create,
            manage and promote property listings. Bring property
            media, AI-assisted content and enquiry management
            together in one connected rental portal.
          </p>

        </div>

      </section>


      {/* Features */}

      <section className="bg-slate-50 px-6 py-20 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              Key Features
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Intelligent Tools for
              <span className="text-[#CC1236]"> Rental Marketing.</span>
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


      {/* Marketing */}

      <section className="px-6 py-20 md:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              Intelligent Marketing
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              From Property Upload
              <span className="text-[#CC1236]"> to Online Visibility.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Bring property information and media into a
              streamlined marketing workflow. Support content
              creation, listing preparation and digital distribution.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "AI-assisted property descriptions",
                "Organized property images and videos",
                "SEO-friendly listing content",
                "Social media marketing workflows",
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

            <Globe
              size={42}
              className="text-[#CC1236]"
            />

            <h3 className="mt-6 text-2xl font-bold">
              Digital Property Presence
            </h3>

            <p className="mt-4 leading-8 text-slate-400">
              Prepare property content for a broader digital
              audience through connected marketing workflows.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">

              {[
                { icon: BrainCircuit, name: "AI Content" },
                { icon: Search, name: "SEO" },
                { icon: Megaphone, name: "Social Media" },
                { icon: BarChart3, name: "Visibility" },
              ].map((item, index) => {

                const Icon = item.icon;

                return (

                  <div
                    key={index}
                    className="rounded-xl border border-white/10 bg-white/5 p-5"
                  >

                    <Icon
                      size={25}
                      className="text-[#CC1236]"
                    />

                    <p className="mt-3 text-sm font-semibold">
                      {item.name}
                    </p>

                  </div>

                );

              })}

            </div>

          </div>

        </div>

      </section>


      {/* Workflow */}

      <section className="bg-slate-50 px-6 py-20 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              How It Works
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              A Smarter Rental
              <span className="text-[#CC1236]"> Workflow.</span>
            </h2>

          </div>

          <div className="grid gap-7 md:grid-cols-4">

            {process.map((step, index) => (

              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-7"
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


     

    </div>
  );
}