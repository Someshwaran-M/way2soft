import { motion } from 'framer-motion'
import {
  Code2,
  MonitorSmartphone,
  BrainCircuit,
  Workflow,
} from 'lucide-react'

const services = [
  {
    icon: Code2,
    title: 'Software Development',
    description:
      'Developing tailored software solutions that address business requirements and operational challenges.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Digital Platforms',
    description:
      'Creating modern web-based platforms and applications with intuitive user experiences.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Intelligent Solutions',
    description:
      'Exploring intelligent technologies and automation to make business processes smarter.',
  },
  {
    icon: Workflow,
    title: 'Business Process Solutions',
    description:
      'Connecting workflows and digital systems to support efficient business operations.',
  },
]

export default function WhatWeDo() {
  return (
    <section className="bg-[#F8F9FC] px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-[#CC1236]/10 px-5 py-2 text-xs font-bold tracking-widest text-[#CC1236]">
            WHAT WE DO
          </span>

          <h2 className="mt-7 text-4xl font-extrabold leading-tight text-[#051230] md:text-5xl">
            Technology Solutions
            <span className="block text-[#CC1236]">
              Designed Around You.
            </span>
          </h2>

          <p className="mt-5 leading-8 text-[#051230]/60">
            From software development to intelligent digital platforms,
            we focus on creating technology that solves real challenges.
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-2xl border border-[#051230]/10 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#CC1236]/40 hover:shadow-xl"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#CC1236]/10 text-[#CC1236] transition group-hover:bg-[#CC1236] group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#051230]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#051230]/60">
                  {item.description}
                </p>

                <div className="mt-7 h-1 w-10 rounded-full bg-[#CC1236] transition-all group-hover:w-20" />

              </motion.div>
            )
          })}

        </div>
      </div>
    </section>
  )
}