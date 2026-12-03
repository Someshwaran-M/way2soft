import { motion } from 'framer-motion'
import {
  Globe,
  Database,
  Cloud,
  BrainCircuit,
  Smartphone,
  Palette,
} from 'lucide-react'

const expertise = [
  {
    icon: Globe,
    title: 'Web Technologies',
    description: 'Modern websites and scalable web applications.',
  },
  {
    icon: Database,
    title: 'Backend & Databases',
    description: 'Application logic, APIs and data management.',
  },
  {
    icon: Cloud,
    title: 'Cloud Technologies',
    description: 'Cloud-based applications and deployment solutions.',
  },
  {
    icon: BrainCircuit,
    title: 'Artificial Intelligence',
    description: 'Intelligent features and automation capabilities.',
  },
  {
    icon: Smartphone,
    title: 'Application Development',
    description: 'Digital experiences across different devices.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'User-friendly interfaces and digital experiences.',
  },
]

export default function OurExpertise() {
  return (
    <section className="bg-white px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div className="max-w-2xl">

            <span className="rounded-full bg-[#CC1236]/10 px-5 py-2 text-xs font-bold tracking-widest text-[#CC1236]">
              OUR EXPERTISE
            </span>

            <h2 className="mt-7 text-4xl font-extrabold text-[#051230] md:text-5xl">
              Technology Meets
              <span className="block text-[#CC1236]">
                Creative Thinking.
              </span>
            </h2>

          </div>

          <p className="max-w-md leading-7 text-[#051230]/60">
            Combining development expertise and creative problem-solving
            to build meaningful digital experiences.
          </p>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {expertise.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group flex gap-5 rounded-2xl border border-[#051230]/10 p-7 transition hover:border-[#CC1236]/40 hover:shadow-lg"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#051230] text-white transition group-hover:bg-[#CC1236]">
                  <Icon size={23} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#051230]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#051230]/60">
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