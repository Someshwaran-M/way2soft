import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Sparkles, MessageCircle } from 'lucide-react'

export default function HomeCTA() {
  return (
    <section className="px-6 pb-24 pt-12">

      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#051230] px-8 py-20 md:px-16">

        {/* Background effects */}
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#CC1236]/20 blur-[100px]" />

        <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#CC1236]/10 blur-[100px]" />

        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '45px 45px',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-4xl text-center"
        >

          {/* Label */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#CC1236]">
            <Sparkles size={15} />
            Let's Build What's Next
          </div>

          {/* Heading */}
          <h2 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Have a Vision?
            <span className="block text-[#CC1236]">
              Let's Turn It Into Reality.
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
            Every great digital solution starts with an idea.
            Whether you're planning a new software product,
            transforming your business or exploring new possibilities,
            we're ready to start the conversation.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

            <Link
              to="/about/talk-to-our-team"
              className="inline-flex items-center gap-3 rounded-full bg-[#CC1236] px-8 py-4 font-bold text-white transition duration-300 hover:bg-white hover:text-[#051230]"
            >
              Start a Conversation
              <ArrowUpRight size={19} />
            </Link>

            <Link
              to="/about/contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition duration-300 hover:bg-white hover:text-[#051230]"
            >
              <MessageCircle size={18} />
              Contact Us
            </Link>

          </div>

          {/* Bottom text */}
          <div className="mt-12 border-t border-white/10 pt-7">
            <p className="text-sm font-medium tracking-wide text-white/40">
              WAY 2 SOFT
              <span className="mx-3 text-[#CC1236]">•</span>
              Technology That Moves Business Forward
            </p>
          </div>

        </motion.div>

      </div>

    </section>
  )
}