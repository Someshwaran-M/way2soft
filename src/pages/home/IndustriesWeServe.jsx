import { motion } from 'framer-motion'
import {
  Building2,
  ShoppingBag,
  BriefcaseBusiness,
  GraduationCap,
  Building,
  Globe,
} from 'lucide-react'

const industries = [
  {
    icon: Building2,
    title: 'Real Estate',
    description: 'Digital solutions for property-related businesses.',
  },
  {
    icon: ShoppingBag,
    title: 'Retail & Commerce',
    description: 'Technology experiences for modern commerce.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Professional Services',
    description: 'Digital tools for service-based businesses.',
  },
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Technology solutions for educational environments.',
  },
  {
    icon: Building,
    title: 'Enterprise',
    description: 'Connected solutions for business operations.',
  },
  {
    icon: Globe,
    title: 'Other Industries',
    description: 'Exploring digital opportunities across sectors.',
  },
]

export default function IndustriesWeServe() {
  return (
    <section className="bg-white px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-[#CC1236]/10 px-5 py-2 text-xs font-bold tracking-widest text-[#CC1236]">
            INDUSTRIES WE SERVE
          </span>

          <h2 className="mt-7 text-4xl font-extrabold leading-tight text-[#051230] md:text-5xl">
            Technology Across
            <span className="block text-[#CC1236]">
              Different Industries.
            </span>
          </h2>

          <p className="mt-5 leading-8 text-[#051230]/60">
            We see opportunities to apply technology across different
            industries, business models and operational environments.
          </p>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {industries.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group flex items-center gap-5 rounded-2xl border border-[#051230]/10 p-7 transition hover:border-[#CC1236]/40 hover:shadow-lg"
              >

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#051230] text-white transition group-hover:bg-[#CC1236]">
                  <Icon size={25} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#051230]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#051230]/60">
                    {item.description}
                  </p>
                </div>

              </motion.div>
            )
          })}

        </div>

      </div>
    </section>
  )
}