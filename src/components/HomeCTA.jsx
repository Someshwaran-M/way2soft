import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle, Sparkles } from "lucide-react";

export default function HomeCTA() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Connect your newsletter API here to save the email.
    setMessage("Thank you for your interest!");
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:py-24">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#C8103E]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#16243D] px-7 py-10 shadow-2xl shadow-black/20 md:px-12 md:py-14"
        >
          {/* Card Decoration */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/5" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/5" />

          <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
            {/* CONTENT */}
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-[#F04468]">
                <Sparkles size={15} />
                Stay Connected
              </span>

              <h3 className="mt-4 max-w-xl text-3xl font-bold leading-tight text-white md:text-4xl">
                Insights for a smarter Digital Future.
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400 md:text-base">
                Get the latest updates, product news, and property technology
                insights delivered straight to your inbox.
              </p>
            </div>

            {/* SUBSCRIPTION FORM */}
            <div>
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-white/10 bg-[#101B32] px-5 py-4 transition-all duration-300 focus-within:border-[#C8103E]">
                  <Mail size={18} className="shrink-0 text-slate-400" />

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setMessage("");
                    }}
                    placeholder="Enter your email address"
                    className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />
                </div>

                <button
                  type="submit"
                  className="flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#C8103E] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#E31846] hover:shadow-lg hover:shadow-[#C8103E]/20"
                >
                  Subscribe
                  <Send size={16} />
                </button>
              </form>

              {message && (
                <p className="mt-4 flex items-center gap-2 text-sm text-green-400">
                  <CheckCircle size={16} />
                  {message}
                </p>
              )}

              <p className="mt-4 text-xs text-slate-500">
                Stay informed. No spam, just useful insights.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}