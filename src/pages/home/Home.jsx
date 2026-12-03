import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, BrainCircuit, Globe2, Workflow } from 'lucide-react'



export default function Home() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-[#051230] px-6 py-24">

        <div className="absolute -right-20 top-0 h-[450px] w-[450px] rounded-full bg-[#CC1236]/20 blur-[120px]" />

        <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-[#CC1236]/10 blur-[120px]" />

        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '55px 55px',
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold tracking-widest text-white">
              <span className="h-2 w-2 rounded-full bg-[#CC1236]" />
              SOFTWARE & TECHNOLOGY COMPANY
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight tracking-tight text-white md:text-7xl">
              Technology That
              <span className="block text-[#CC1236]">
                Moves Business
              </span>
              Forward.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/65">
              We build innovative software, digital platforms and
              technology solutions that help businesses simplify
              operations and move confidently into the future.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                to="/platform"
                className="inline-flex items-center gap-3 rounded-full bg-[#CC1236] px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#051230]"
              >
                Explore Our Solutions
                <ArrowUpRight size={19} />
              </Link>

              <Link
                to="/about/contact"
                className="rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#051230]"
              >
                Talk to Our Team
              </Link>

            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >

            <div className="relative flex aspect-square items-center justify-center rounded-[40px] border border-white/10 bg-white/[0.04] p-10 backdrop-blur-xl">

              <div className="absolute inset-8 rounded-full border border-white/10" />
              <div className="absolute inset-16 rounded-full border border-[#CC1236]/20" />

              <div className="relative flex h-48 w-48 items-center justify-center rounded-[35px] border border-white/10 bg-white/5 p-8 shadow-2xl">
                <img
                  src="/logo-bg.png"
                  alt="Way 2 Soft"
                  className="w-full object-contain"
                />
              </div>

              <div className="absolute left-8 top-16 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#051230] text-[#CC1236] shadow-xl">
                <Code2 size={27} />
              </div>

              <div className="absolute right-8 top-24 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#051230] text-[#CC1236] shadow-xl">
                <BrainCircuit size={27} />
              </div>

              <div className="absolute bottom-16 left-12 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#051230] text-[#CC1236] shadow-xl">
                <Globe2 size={27} />
              </div>

              <div className="absolute bottom-12 right-12 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#051230] text-[#CC1236] shadow-xl">
                <Workflow size={27} />
              </div>

            </div>
          </motion.div>

        </div>
      </section>



      

    </main>
  )
}