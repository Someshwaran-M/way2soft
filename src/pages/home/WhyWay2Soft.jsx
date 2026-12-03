import { motion } from 'framer-motion'
import {
  Lightbulb,
  Layers3,
  ShieldCheck,
  Globe2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const advantages = [
  {
    icon: Lightbulb,
    title: 'Innovation Driven',
    description:
      'We approach challenges with fresh ideas and practical technology solutions.',
  },
  {
    icon: Layers3,
    title: 'Purpose-Built Solutions',
    description:
      'We focus on creating digital experiences around real business requirements.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality & Reliability',
    description:
      'We value thoughtful development, dependable experiences and continuous improvement.',
  },
  {
    icon: Globe2,
    title: 'Future Focused',
    description:
      'We embrace evolving technologies to support changing business needs.',
  },
]

export default function WhyWay2Soft() {
  return (
    <section className="bg-[#051230] px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          <div>

            <span className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-bold tracking-widest text-[#CC1236]">
              THE WAY 2 SOFT ADVANTAGE
            </span>

            <h2 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-5xl">
              Ideas Into
              <span className="block text-[#CC1236]">
                Digital Possibilities.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-white/55">
              We believe effective technology starts with understanding
              people and their challenges. Our approach combines
              innovation, thoughtful design and practical development.
            </p>

            <Link
              to="/about/company"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#CC1236] px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#051230]"
            >
              Learn About Us
              <ArrowUpRight size={19} />
            </Link>

          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {advantages.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-[#CC1236]/50 hover:bg-white/[0.07]"
                >

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#CC1236] text-white">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/55">
                    {item.description}
                  </p>

                </motion.div>
              )
            })}

          </div>

        </div>
      </div>
    </section>
  )
}