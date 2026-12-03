import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CompanyIntroduction() {
  return (
    <section className="bg-white px-6 py-24">

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <span className="rounded-full bg-[#CC1236]/10 px-5 py-2 text-xs font-bold tracking-widest text-[#CC1236]">
            WHO WE ARE
          </span>

          <h2 className="mt-7 text-4xl font-extrabold leading-tight text-[#051230] md:text-5xl">
            Building the Digital
            <span className="block text-[#CC1236]">
              Foundations of Tomorrow.
            </span>
          </h2>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <p className="text-lg leading-8 text-[#051230]/70">
            Way 2 Soft is a technology company focused on developing
            software, digital products and intelligent solutions
            for modern business needs.
          </p>

          <p className="mt-5 leading-8 text-[#051230]/55">
            We bring together technology, creativity and practical
            thinking to transform ideas into useful digital
            experiences. Our focus is on building solutions that
            make everyday business processes simpler and more connected.
          </p>

          <Link
            to="/about/company"
            className="mt-8 inline-flex items-center gap-2 font-bold text-[#CC1236] transition hover:gap-4"
          >
            Discover Our Company
            <ArrowUpRight size={19} />
          </Link>

        </motion.div>

      </div>
    </section>
  )
}