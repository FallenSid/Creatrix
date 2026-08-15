import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-10 lg:py-16" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="cta-wrap p-10 lg:p-14"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* SVG wave decoration */}
          <div className="absolute inset-0 overflow-hidden rounded-[18px] pointer-events-none">
            <svg
              className="absolute -right-20 -bottom-20 opacity-15"
              width="400"
              height="300"
              viewBox="0 0 400 300"
              fill="none"
            >
              <path
                d="M0 150 Q 50 50, 100 150 T 200 150 T 300 150 T 400 150"
                stroke="#39ff14"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M0 180 Q 50 80, 100 180 T 200 180 T 300 180 T 400 180"
                stroke="#39ff14"
                strokeWidth="1.5"
                fill="none"
                opacity="0.6"
              />
              <path
                d="M0 210 Q 50 110, 100 210 T 200 210 T 300 210 T 400 210"
                stroke="#39ff14"
                strokeWidth="1"
                fill="none"
                opacity="0.3"
              />
            </svg>

            {/* Floating particles inside CTA */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-[#39ff14]"
                style={{
                  width: i % 3 === 0 ? 4 : 2,
                  height: i % 3 === 0 ? 4 : 2,
                  top: `${15 + i * 10}%`,
                  right: `${15 + i * 6}%`,
                  opacity: 0.15,
                }}
                animate={{
                  y: [0, -15, 0],
                  opacity: [0.1, 0.4, 0.1],
                  scale: [1, 1.5, 1],
                }}
                transition={{ duration: 3 + i * 0.6, repeat: Infinity, delay: i * 0.4 }}
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Left: icon + text */}
            <div className="flex items-center gap-6">
              <motion.div
                className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(57,255,20,0.1)',
                  border: '1px solid rgba(57,255,20,0.3)',
                }}
                animate={{
                  boxShadow: [
                    '0 0 10px rgba(57,255,20,0.2)',
                    '0 0 25px rgba(57,255,20,0.5)',
                    '0 0 10px rgba(57,255,20,0.2)',
                  ],
                  rotate: [0, 4, -4, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <MessageCircle size={28} color="#39ff14" strokeWidth={1.5} />
              </motion.div>

              <div>
                <motion.h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Have a project in mind?
                  <br className="hidden sm:block" />
                  <span className="text-[#39ff14]"> Let's build it together.</span>
                </motion.h2>
                <motion.p
                  className="text-white/55 text-sm mt-2"
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.32 }}
                >
                  Tell us what you need, and we'll turn your requirements into a solution that works for you.
                </motion.p>
              </div>
            </div>

            {/* Right: CTA button */}
            <motion.button
              className="btn-primary flex items-center gap-3 px-8 py-4 text-base font-bold whitespace-nowrap"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.42 }}
            >
              Start a Project
              <div className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center">
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
