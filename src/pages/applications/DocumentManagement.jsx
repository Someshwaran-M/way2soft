import React from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  FileCheck,
  FileSignature,
  CalendarDays,
  Bell,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  FolderLock,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Centralized Documents",
    description:
      "Keep tenancy agreements, inventories and property records organized in one digital environment.",
  },
  {
    icon: FileSignature,
    title: "Electronic Signatures",
    description:
      "Support digital signing workflows for tenancy agreements and other important documents.",
  },
  {
    icon: CalendarDays,
    title: "Compliance Reminders",
    description:
      "Track recurring responsibilities such as boiler servicing, BER certificates and inspections.",
  },
  {
    icon: Bell,
    title: "Automated Notifications",
    description:
      "Send reminders through email and WhatsApp integrations for important upcoming activities.",
  },
  {
    icon: FolderLock,
    title: "Secure Storage",
    description:
      "Keep important property documentation organized with controlled access.",
  },
  {
    icon: ClipboardList,
    title: "Document Tracking",
    description:
      "Monitor document status, important dates and outstanding actions.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Upload Documents",
    description:
      "Add tenancy agreements, inventories and property records.",
  },
  {
    number: "02",
    title: "Organize & Manage",
    description:
      "Categorize documents and assign access to authorized users.",
  },
  {
    number: "03",
    title: "Sign Digitally",
    description:
      "Complete electronic document signing workflows.",
  },
  {
    number: "04",
    title: "Monitor & Remind",
    description:
      "Track deadlines and receive notifications for upcoming activities.",
  },
];

export default function DocumentManagement() {
  return (
    <div className="bg-white text-[#051230]">

      {/* Hero */}

      <section className="relative overflow-hidden bg-[#051230] px-6 py-24 text-white md:py-32">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#CC1236]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-300">
              <FileCheck size={16} className="text-[#CC1236]" />
              Digital Document Solutions
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
              Lifecycle Document
              <span className="block text-[#CC1236]">
                Management & E-Signing.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Manage property documents throughout their lifecycle
              with centralized storage, electronic signatures,
              compliance tracking and automated reminders.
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
                  Document Workspace
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  Property Documents
                </h3>
              </div>

              <FileText
                size={35}
                className="text-[#CC1236]"
              />

            </div>

            {[
              "Tenancy Agreement",
              "Check-in Inventory",
              "Check-out Inventory",
              "BER Certificate",
              "Inspection Report",
            ].map((item, index) => (

              <div
                key={index}
                className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4"
              >

                <div className="flex items-center gap-3">

                  <FileCheck
                    size={19}
                    className="text-[#CC1236]"
                  />

                  <span className="text-sm text-slate-200">
                    {item}
                  </span>

                </div>

                <CheckCircle2
                  size={19}
                  className="text-emerald-400"
                />

              </div>

            ))}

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
            Every Property Document.
            <span className="text-[#CC1236]"> One Place.</span>
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            From the beginning of a tenancy to its completion,
            organize documents, manage signatures and monitor
            recurring compliance activities through a connected
            digital document management platform.
          </p>

        </div>

      </section>


      {/* Features */}

      <section className="bg-slate-50 px-6 py-20 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              Platform Features
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Smarter Document
              <span className="text-[#CC1236]"> Management.</span>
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


      {/* Compliance */}

      <section className="px-6 py-20 md:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>

            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              Stay Organized
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Never Miss an Important
              <span className="text-[#CC1236]"> Property Deadline.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Keep track of recurring property responsibilities
              and important documentation dates through organized
              reminders and activity tracking.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Annual boiler servicing",
                "BER certificate tracking",
                "Routine property inspections",
                "Tenancy document renewals",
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

            <CalendarDays
              size={42}
              className="text-[#CC1236]"
            />

            <h3 className="mt-6 text-2xl font-bold">
              Compliance Calendar
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              A centralized view of upcoming property activities
              and important documentation deadlines.
            </p>

            {[
              "Boiler servicing reminder",
              "BER certificate review",
              "Routine inspection",
            ].map((item, index) => (

              <div
                key={index}
                className="mt-5 flex items-center gap-4 rounded-xl border border-white/10 p-4"
              >

                <Clock
                  size={20}
                  className="text-[#CC1236]"
                />

                <span className="text-sm">
                  {item}
                </span>

              </div>

            ))}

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
              A Connected Document
              <span className="text-[#CC1236]"> Lifecycle.</span>
            </h2>

          </div>

          <div className="grid gap-7 md:grid-cols-4">

            {workflow.map((step, index) => (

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