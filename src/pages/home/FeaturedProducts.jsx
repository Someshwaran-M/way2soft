import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ShieldCheck,
  FileCheck,
  Building2,
  Users,
  Gavel,
} from 'lucide-react'

const products = [
  {
    number: '01',
    title: 'Tenant Onboarding & Verification App',
    description:
      'A digital solution for streamlined tenant onboarding and verification.',
    icon: ShieldCheck,
  },
  {
    number: '02',
    title: 'Document Management & E-Signing App',
    description:
      'A centralised application for tenancy documents and digital signing.',
    icon: FileCheck,
  },
  {
    number: '03',
    title: 'AI-Powered Home Rental Portal App',
    description:
      'An intelligent platform for property listings and rental enquiries.',
    icon: Building2,
  },
  {
    number: '04',
    title: 'House Sales & Buyer CRM App',
    description:
      'A digital solution for managing property sales and buyer relationships.',
    icon: Users,
  },
  {
    number: '05',
    title: 'Licensed Property Bidding Portal App',
    description:
      'A dedicated digital bidding experience for licensed property professionals.',
    icon: Gavel,
  },
]

export default function FeaturedProducts() {
  return (
    <section className="bg-[#F8F9FC] px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div className="max-w-3xl">

            <span className="rounded-full bg-[#CC1236]/10 px-5 py-2 text-xs font-bold tracking-widest text-[#CC1236]">
              FEATURED PRODUCTS
            </span>

            <h2 className="mt-7 text-4xl font-extrabold leading-tight text-[#051230] md:text-5xl">
              Digital Products.
              <span className="block text-[#CC1236]">
                Practical Possibilities.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-[#051230]/60">
              Explore our property technology product ecosystem,
              developed to support modern property-related workflows.
            </p>

          </div>

          <Link
            to="/platform"
            className="inline-flex items-center gap-2 font-bold text-[#CC1236] transition hover:gap-4"
          >
            Explore Products
            <ArrowUpRight size={19} />
          </Link>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {products.map((product, index) => {
            const Icon = product.icon

            return (
              <motion.div
                key={product.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group rounded-2xl border border-[#051230]/10 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#CC1236]/40 hover:shadow-xl"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#CC1236]/10 text-[#CC1236] transition group-hover:bg-[#CC1236] group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <span className="text-sm font-bold text-[#051230]/25">
                    {product.number}
                  </span>

                </div>

                <h3 className="mt-8 text-xl font-bold leading-snug text-[#051230]">
                  {product.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#051230]/60">
                  {product.description}
                </p>

                <Link
                  to="/platform"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#CC1236] transition group-hover:gap-4"
                >
                  Explore Application
                  <ArrowUpRight size={17} />
                </Link>

              </motion.div>
            )
          })}

        </div>

      </div>
    </section>
  )
}