import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  LockKeyhole,
  FileCheck,
  Users,
  MessageCircle,
  Fingerprint,
  ArrowRight,
  CheckCircle2,
  UploadCloud,
  ClipboardCheck,
  UserCheck,
} from "lucide-react";

const features = [
  {
    icon: LockKeyhole,
    title: "End-to-End Encryption",
    description:
      "Protect sensitive tenant information with secure document transmission and controlled access.",
  },
  {
    icon: FileCheck,
    title: "Document Verification",
    description:
      "Collect identity documents, bank statements, references and supporting verification records.",
  },
  {
    icon: Users,
    title: "Controlled Access",
    description:
      "Allow tenants and authorized property managers to access relevant onboarding information.",
  },
  {
    icon: MessageCircle,
    title: "Smart Notifications",
    description:
      "Notify tenants about missing documents and pending verification activities.",
  },
  {
    icon: Fingerprint,
    title: "Audit Tracking",
    description:
      "Maintain traceable activity records for document submissions and verification actions.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy Protection",
    description:
      "Support secure information handling and privacy-conscious property management workflows.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tenant Registration",
    description:
      "Tenants receive secure access to begin their onboarding process.",
  },
  {
    number: "02",
    title: "Document Submission",
    description:
      "Upload identification, financial documents and required references.",
  },
  {
    number: "03",
    title: "Verification",
    description:
      "Authorized property managers review submitted information.",
  },
  {
    number: "04",
    title: "Approval",
    description:
      "Complete verification and move forward with the tenancy process.",
  },
];

export default function TenantOnboarding() {
  return (
    <div className="bg-white text-[#051230]">

      {/* Hero */}

      <section className="relative overflow-hidden bg-[#051230] px-6 py-24 text-white md:py-32">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#CC1236]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-300">
              <ShieldCheck size={16} className="text-[#CC1236]" />
              Secure Tenant Management
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
              Encrypted Tenant
              <span className="block text-[#CC1236]">
                Onboarding & Verification.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Simplify tenant onboarding with a secure digital platform
              for document collection, identity verification,
              communication and approval workflows.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/about/contact"
                className="inline-flex items-center gap-3 rounded-lg bg-[#CC1236] px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#051230]"
              >
                Talk to Our Team
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/applications"
                className="inline-flex items-center gap-3 rounded-lg border border-white/30 px-7 py-4 font-semibold transition hover:bg-white hover:text-[#051230]"
              >
                All Applications
              </Link>

            </div>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur-xl md:p-10">

            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Tenant Portal</p>
                <h3 className="mt-1 text-2xl font-bold">
                  Verification Status
                </h3>
              </div>

              <div className="rounded-xl bg-[#CC1236] p-3">
                <ShieldCheck size={28} />
              </div>
            </div>

            {[
              "Identity verification",
              "Bank statement",
              "Employment reference",
              "Address verification",
            ].map((item, index) => (
              <div
                key={index}
                className="mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <span className="text-sm text-slate-200">{item}</span>

                <CheckCircle2
                  size={20}
                  className="text-emerald-400"
                />
              </div>
            ))}

            <div className="mt-7 rounded-xl bg-[#CC1236]/10 p-5">
              <div className="flex items-center gap-3">
                <LockKeyhole className="text-[#CC1236]" />
                <span className="font-semibold">
                  Secure Document Environment
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Designed for protected document handling and
                authorized access.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* Overview */}

      <section className="px-6 py-20 md:py-28">

        <div className="mx-auto max-w-7xl text-center">

          <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
            Application Overview
          </span>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold md:text-5xl">
            Make Tenant Onboarding
            <span className="text-[#CC1236]"> Simple & Secure.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-600">
            Replace disconnected document collection processes with
            an organized digital onboarding experience. Give tenants
            a straightforward way to submit information while helping
            property managers review and track applications.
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
              Everything Needed for
              <span className="text-[#CC1236]"> Secure Verification.</span>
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


      {/* Workflow */}

      <section className="px-6 py-20 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              How It Works
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              A Clear Onboarding
              <span className="text-[#CC1236]"> Journey.</span>
            </h2>

          </div>

          <div className="grid gap-7 md:grid-cols-4">

            {steps.map((step, index) => (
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


      {/* CTA */}

     

    </div>
  );
}