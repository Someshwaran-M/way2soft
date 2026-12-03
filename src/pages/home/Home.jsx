import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function Home() {
  return (
    <main className="overflow-hidden bg-white font-['Roboto',sans-serif]">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[600px] items-center overflow-hidden bg-cover bg-center bg-no-repeat px-5 py-20 sm:px-8 md:min-h-[650px] lg:min-h-[680px]"
        style={{
          backgroundImage: "url('/home/hero-bg.png')",
        }}
      >

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#051230]/95 via-[#051230]/80 to-[#051230]/35" />

        {/* Crimson glow */}
        <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#CC1236]/15 blur-[110px]" />

        {/* Hero content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >

            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] font-semibold tracking-[0.15em] text-white backdrop-blur-sm sm:text-xs">

              <span className="h-2 w-2 rounded-full bg-[#CC1236]" />

              SOFTWARE & TECHNOLOGY COMPANY

            </span>

            {/* Heading */}
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]">

              Technology That

              <span className="block text-[#CC1236]">
                Moves Business
              </span>

              Forward.

            </h1>

            {/* Description */}
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base md:text-lg md:leading-8">
              We build innovative software, digital platforms and
              technology solutions that help businesses simplify
              operations and move confidently into the future.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">

              <Link
                to="/platform"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#CC1236] px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-white hover:text-[#051230] sm:px-8 sm:py-4"
              >
                Explore Our Solutions
                <ArrowUpRight size={18} />
              </Link>

              <Link
                to="/about/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:bg-white hover:text-[#051230] sm:px-8 sm:py-4"
              >
                Let's Connect
              </Link>

            </div>

          </motion.div>

        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-[#051230]/50 to-transparent" />

      </section>

    </main>
  )
}