import React from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  Workflow,
  BrainCircuit,
  MessageSquare,
  MessageCircle,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  FileSignature,
  Code2,
  Database,
  Server,
  Cloud,
  GitBranch,
  Cpu,
  Monitor,
  LockKeyhole,
  Zap,
} from "lucide-react";
import HomeCTA from "../../components/HomeCTA";

/* ---------------------------------------
   TECHNOLOGY SOLUTION HIGHLIGHTS
--------------------------------------- */

const solutionHighlights = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Build tailored software applications that align with business goals, streamline operations and support evolving requirements.",
  },
  {
    icon: Workflow,
    title: "Digital Transformation",
    description:
      "Modernise business processes with connected digital workflows, application integrations and efficient automation.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Intelligent Automation",
    description:
      "Use AI-driven capabilities and intelligent workflows to reduce repetitive tasks and support smarter decisions.",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description:
      "Create reliable, scalable digital environments with modern cloud platforms, deployment practices and infrastructure tools.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity & Data Protection",
    description:
      "Strengthen applications and business data with secure authentication, access controls and responsible data practices.",
  },
  {
    icon: BarChart3,
    title: "Data & System Integration",
    description:
      "Connect platforms, APIs and business data to improve visibility, consistency and collaboration across systems.",
  },
];

/* ---------------------------------------
   TECHNOLOGY SERVICES
--------------------------------------- */

const services = [
  {
    icon: Monitor,
    title: "Web & Application Development",
    description:
      "Design and develop responsive websites, web applications and digital platforms that deliver effective user experiences.",
  },
  {
    icon: Server,
    title: "Backend & API Engineering",
    description:
      "Develop dependable backend services, APIs and database-driven systems to support connected business applications.",
  },
  {
    icon: Cloud,
    title: "Cloud, DevOps & Integration",
    description:
      "Support modern deployments, cloud infrastructure, containerisation and integrations for scalable digital products.",
  },
];

/* ---------------------------------------
   TECHNOLOGY & TOOLS ECOSYSTEM

   Core technologies are based on the
   project stack discussed.

   Additional technologies represent
   compatible ecosystem options.
--------------------------------------- */

const technologyStack = [
  {
    category: "Programming Languages",
    description:
      "Languages used to build application interfaces, backend services, business logic and database operations.",
    icon: Code2,
    tools: [
      { name: "JavaScript", type: "Core" },
      { name: "TypeScript", type: "Additional" },
      { name: "Java", type: "Core" },
      { name: "Python", type: "Additional" },
      { name: "SQL", type: "Core" },
      { name: "HTML5", type: "Core" },
      { name: "CSS3", type: "Core" },
      { name: "PHP", type: "Additional" },
      { name: "C", type: "Additional" },
      { name: "C++", type: "Additional" },
      { name: "C#", type: "Additional" },
      { name: "Go", type: "Additional" },
      { name: "Ruby", type: "Additional" },
      { name: "Kotlin", type: "Additional" },
      { name: "Swift", type: "Additional" },
    ],
  },
  {
    category: "Frontend Development",
    description:
      "Modern frontend technologies for responsive interfaces and interactive property management experiences.",
    icon: Monitor,
    tools: [
      { name: "React.js", type: "Core" },
      { name: "Vite", type: "Additional" },
      { name: "React Router", type: "Additional" },
      { name: "Tailwind CSS", type: "Additional" },
      { name: "Bootstrap", type: "Additional" },
      { name: "Framer Motion", type: "Additional" },
      { name: "HTML5", type: "Core" },
      { name: "CSS3", type: "Core" },
    ],
  },
  {
    category: "Backend Development",
    description:
      "Backend services, APIs and business logic that power connected property applications.",
    icon: Server,
    tools: [
      { name: "Java", type: "Core" },
      { name: "Spring Boot", type: "Additional" },
      { name: "Node.js", type: "Additional" },
      { name: "Express.js", type: "Additional" },
      { name: "Python", type: "Additional" },
      { name: "Django", type: "Additional" },
      { name: "FastAPI", type: "Additional" },
      { name: "REST APIs", type: "Core" },
      { name: "GraphQL", type: "Additional" },
    ],
  },
  {
    category: "Database Management",
    description:
      "Structured data storage and database management for property, tenant, buyer and business records.",
    icon: Database,
    tools: [
      { name: "PostgreSQL", type: "Core" },
      { name: "MySQL", type: "Additional" },
      { name: "MongoDB", type: "Additional" },
      { name: "SQLite", type: "Additional" },
      { name: "Redis", type: "Additional" },
      { name: "pgAdmin", type: "Core" },
    ],
  },
  {
    category: "Authentication & Security",
    description:
      "Authentication, authorization and security practices for protecting sensitive property information.",
    icon: ShieldCheck,
    tools: [
      { name: "Keycloak", type: "Core" },
      { name: "OAuth 2.0", type: "Additional" },
      { name: "OpenID Connect", type: "Additional" },
      { name: "JWT", type: "Additional" },
      { name: "Role-Based Access", type: "Core" },
      { name: "Data Encryption", type: "Core" },
      { name: "Audit Logs", type: "Core" },
      { name: "HTTPS / SSL", type: "Additional" },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    description:
      "Cloud infrastructure and storage technologies for managing application resources and property media.",
    icon: Cloud,
    tools: [
      { name: "Cloudflare R2", type: "Planned" },
      { name: "AWS", type: "Additional" },
      { name: "Microsoft Azure", type: "Additional" },
      { name: "Google Cloud", type: "Additional" },
      { name: "Docker", type: "Core" },
      { name: "Nginx", type: "Additional" },
      { name: "Linux", type: "Additional" },
    ],
  },
  {
    category: "DevOps & Development Tools",
    description:
      "Development, version control, containerization and deployment tools for reliable software delivery.",
    icon: GitBranch,
    tools: [
      { name: "Git", type: "Additional" },
      { name: "GitHub", type: "Additional" },
      { name: "GitLab", type: "Additional" },
      { name: "Docker", type: "Core" },
      { name: "Postman", type: "Additional" },
      { name: "VS Code", type: "Additional" },
      { name: "IntelliJ IDEA", type: "Additional" },
      { name: "CI/CD", type: "Additional" },
    ],
  },
  {
    category: "AI & Automation",
    description:
      "Intelligent capabilities for listing generation, workflow automation and enquiry management.",
    icon: BrainCircuit,
    tools: [
      { name: "AI Integrations", type: "Planned" },
      { name: "LLM APIs", type: "Additional" },
      { name: "AI Listing Generation", type: "Planned" },
      { name: "Automated Workflows", type: "Core" },
      { name: "Lead Filtering", type: "Planned" },
      { name: "Spam Detection", type: "Planned" },
    ],
  },
  {
    category: "Communication & Integrations",
    description:
      "Communication channels and integrations that help property professionals stay connected.",
    icon: MessageCircle,
    tools: [
      { name: "WhatsApp Business API", type: "Planned" },
      { name: "Email Integration", type: "Core" },
      { name: "SMTP", type: "Additional" },
      { name: "Webhooks", type: "Additional" },
      { name: "Third-Party APIs", type: "Core" },
      { name: "SMS Integration", type: "Additional" },
    ],
  },
  {
    category: "Digital Documents & E-Signing",
    description:
      "Digital document workflows for agreements, property records and compliance management.",
    icon: FileSignature,
    tools: [
      { name: "Digital Documents", type: "Core" },
      { name: "Electronic Signatures", type: "Core" },
      { name: "PDF Processing", type: "Additional" },
      { name: "Document Verification", type: "Core" },
      { name: "Compliance Reminders", type: "Core" },
      { name: "Document Audit Trails", type: "Core" },
    ],
  },
];


/* ---------------------------------------
   TECHNOLOGY BADGE
--------------------------------------- */

function TechnologyBadge({ tool }) {
  const badgeStyles = {
    Core: "border-emerald-200 bg-emerald-50 text-emerald-700",
    Additional: "border-slate-200 bg-white text-slate-600",
    Planned: "border-amber-200 bg-amber-50 text-amber-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${badgeStyles[tool.type]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {tool.name}
    </span>
  );
}


/* ---------------------------------------
   MAIN COMPONENT
--------------------------------------- */

export default function SolutionsOverview() {
  return (
    <div className="min-h-screen bg-white text-[#051230]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#051230] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#CC1236]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/80">
            <span className="h-2 w-2 rounded-full bg-[#CC1236]" />
            Our Technology Solutions
          </div>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Technology That
            <span className="block text-[#CC1236]">
              Moves Business Forward.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            Way 2 Soft delivers thoughtful digital solutions through software
            development, modern applications, intelligent automation and
            connected technology to help businesses work smarter and grow.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/applications"
              className="inline-flex items-center gap-3 rounded-lg bg-[#CC1236] px-7 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#051230]"
            >
              Explore Our Solutions
              <ArrowRight size={19} />
            </Link>

            <Link
              to="/about/contact"
              className="inline-flex items-center gap-3 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#051230]"
            >
              Talk to Our Team
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              What We Deliver
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              A Smarter Approach to
              <span className="text-[#CC1236]"> Technology.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Every business has unique challenges, goals and ways of working.
              The right technology can simplify complex processes, connect
              teams and create better experiences for customers and employees.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Way 2 Soft combines modern development practices, reliable
              architecture and practical innovation to help organisations
              build, improve and scale their digital capabilities.
            </p>
          </div>

          <div className="relative">
            <div className="rounded-3xl bg-[#051230] p-8 text-white md:p-10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#CC1236]">
                <Zap size={32} />
              </div>

              <h3 className="text-2xl font-bold md:text-3xl">
                Technology Built Around Your Goals
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Bringing people, processes and digital capabilities together
                to create secure, connected and scalable solutions.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Purpose-built digital solutions",
                  "Scalable application architecture",
                  "Intelligent process automation",
                  "Secure systems and integrations",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-[#CC1236]"
                    />
                    <span className="text-sm text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION HIGHLIGHTS */}
      <section className="bg-slate-50 px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              Our Capabilities
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
              Technology Solutions
              <span className="text-[#CC1236]"> That Deliver.</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              From software engineering to intelligent automation, we bring
              together the capabilities businesses need to move forward.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutionHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#CC1236]/40 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#051230] text-white transition-colors duration-300 group-hover:bg-[#CC1236]">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">{item.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY & TOOLS ECOSYSTEM */}
      <section className="relative overflow-hidden bg-[#051230] px-6 py-20 text-white md:py-28">
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#CC1236]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold uppercase tracking-[2px] text-[#CC1236]">
              <Cpu size={16} />
              Technology & Innovation
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight md:text-5xl">
              Built with Modern
              <span className="block text-[#CC1236]">
                Technologies & Tools.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              We work with modern programming languages, development
              frameworks, databases, cloud platforms and integration tools
              to build secure, reliable and scalable digital solutions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {technologyStack.map((category, index) => {
              const Icon = category.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#CC1236]/60 hover:bg-white/[0.07] hover:shadow-2xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#CC1236] text-white transition-transform duration-300 group-hover:scale-110">
                      <Icon size={23} />
                    </div>

                    <h3 className="text-lg font-bold">
                      {category.category}
                    </h3>
                  </div>

                  <p className="mt-5 min-h-[72px] text-sm leading-7 text-slate-400">
                    {category.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.tools.map((tool, toolIndex) => (
                      <TechnologyBadge key={toolIndex} tool={tool} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="text-sm text-slate-300">
                Core project technologies
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
              <span className="text-sm text-slate-300">
                Additional compatible technologies
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="text-sm text-slate-300">
                Planned integrations and capabilities
              </span>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm leading-7 text-slate-400">
              Technology choices are selected according to project
              requirements, integration needs, security considerations
              and scalability.
            </p>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
              What We Do
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
              Technology for
              <span className="text-[#CC1236]"> Every Step Forward.</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We bring together the expertise and technology needed to turn
              ideas into useful, dependable digital experiences.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 p-8 transition-all duration-300 hover:border-[#CC1236]/40 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#CC1236]/10 text-[#CC1236]">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{service.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPLORE APPLICATIONS */}
      <section className="bg-[#051230] px-6 py-20 text-white md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#CC1236]">
            <LockKeyhole size={30} />
          </div>

          <span className="text-sm font-bold uppercase tracking-[3px] text-[#CC1236]">
            Explore Our Work
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
            Discover What
            <span className="block text-[#CC1236]">
              Technology Can Make Possible.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Explore our applications and digital solutions to learn more
            about their features, technologies and capabilities.
          </p>

          <Link
            to="/applications"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#CC1236] px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#051230]"
          >
            Explore Applications
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <HomeCTA />
    </div>
  );
}
