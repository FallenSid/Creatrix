import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, CheckSquare, Layers, Headphones, ArrowRight, CheckCircle2 } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Market Exploration',
    desc: 'We go to the ground, talk to business owners and observe real-world challenges.',
  },
  {
    icon: CheckSquare,
    title: 'Problem Validation',
    desc: 'We analyse conversations and find patterns in problems that matter.',
  },
  {
    icon: Layers,
    title: 'Custom Solutions',
    desc: 'We build scalable, simple and effective solutions tailored to your business.',
  },
  {
    icon: Headphones,
    title: 'Long-Term Support',
    desc: 'We stay with you, improve continuously and grow together.',
  },
];

const reasons = [
  'We build what businesses actually need.',
  'We save time, reduce costs and remove frustration.',
  'We create long-term value, not temporary fixes.',
];

export default function WhatWeDoSection() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const imgRef = useRef(null);

  const leftInView = useInView(leftRef, { once: true, margin: '-60px' });
  const rightInView = useInView(rightRef, { once: true, margin: '-60px' });
  const imgInView = useInView(imgRef, { once: true, margin: '-60px' });

  return (
    <section
      className="py-20 lg:py-28"
      id="about-us"
      style={{
        background: 'linear-gradient(to bottom, rgba(57,255,20,0.02) 0%, transparent 20%, transparent 80%, rgba(57,255,20,0.02) 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-8 items-start">

          {/* ── Left: What We Do ── */}
          <div ref={leftRef} className="space-y-8">
            <div>
              <motion.p
                className="text-[#39ff14] text-xs font-bold tracking-[3px] uppercase mb-3"
                initial={{ opacity: 0, y: 10 }}
                animate={leftInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
              >
                What We Do
              </motion.p>
              <motion.h2
                className="text-3xl sm:text-4xl font-bold text-white leading-snug"
                initial={{ opacity: 0, y: 20 }}
                animate={leftInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                We turn real problems into powerful solutions.
              </motion.h2>
            </div>

            {/* Service grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              {services.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.title}
                    className="flex gap-4 items-start group cursor-default"
                    initial={{ opacity: 0, x: -25 }}
                    animate={leftInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  >
                    <motion.div
                      className="w-11 h-11 rounded-xl bg-[#39ff14]/08 border border-[#39ff14]/20 flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(57,255,20,0.07)' }}
                      whileHover={{ scale: 1.1, background: 'rgba(57,255,20,0.15)', borderColor: 'rgba(57,255,20,0.5)' }}
                    >
                      <Icon size={18} color="#39ff14" strokeWidth={1.5} />
                    </motion.div>
                    <div>
                      <p className="text-white font-semibold text-sm mb-1">{s.title}</p>
                      <p className="text-white/45 text-xs leading-relaxed">{s.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.a
              href="#"
              className="inline-flex items-center gap-2 text-[#39ff14] text-sm font-semibold group"
              initial={{ opacity: 0 }}
              animate={leftInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.72 }}
              whileHover={{ x: 4 }}
            >
              Learn More About Us
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </motion.a>
          </div>

          {/* ── Center: Image ── */}
          <motion.div
            ref={imgRef}
            className="relative"
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={imgInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          >
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                border: '1px solid rgba(57,255,20,0.15)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
              }}
            >
              <img
                src="https://images.pexels.com/photos/6803529/pexels-photo-6803529.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600"
                alt="Team solving problems"
                className="w-full object-cover"
                style={{ height: '480px', filter: 'brightness(0.6) saturate(0.6) hue-rotate(60deg)' }}
              />

              {/* Green overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(0,15,0,0.9) 0%, rgba(0,10,0,0.3) 50%, transparent 100%)',
                }}
              />

              {/* Green color tint overlay */}
              <div
                className="absolute inset-0"
                style={{ background: 'rgba(57,255,20,0.04)', mixBlendMode: 'screen' }}
              />

              {/* Bottom badge */}
              <motion.div
                className="absolute bottom-5 left-5 right-5"
                initial={{ opacity: 0, y: 15 }}
                animate={imgInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <div
                  className="rounded-xl p-4"
                  style={{
                    background: 'rgba(8,15,8,0.92)',
                    border: '1px solid rgba(57,255,20,0.2)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="w-2 h-2 rounded-full bg-[#39ff14]"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <p className="text-white font-bold text-sm">Real-world research in action</p>
                  </div>
                  <p className="text-white/45 text-xs mt-1 ml-5">We go where the problems are.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ── Right: Why It Matters ── */}
          <div ref={rightRef} className="space-y-8">
            <div>
              <motion.p
                className="text-[#39ff14] text-xs font-bold tracking-[3px] uppercase mb-3"
                initial={{ opacity: 0, y: 10 }}
                animate={rightInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Why It Matters
              </motion.p>
              <motion.h2
                className="text-3xl sm:text-4xl font-bold text-white leading-snug"
                initial={{ opacity: 0, y: 20 }}
                animate={rightInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Most companies guess. We listen.
              </motion.h2>
            </div>

            <motion.p
              className="text-white/55 text-sm leading-relaxed"
              initial={{ opacity: 0, y: 15 }}
              animate={rightInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Most products are built in offices. We believe the best solutions are born in the real world.
            </motion.p>

            <div className="space-y-5">
              {reasons.map((r, i) => (
                <motion.div
                  key={r}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 25 }}
                  animate={rightInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                  >
                    <CheckCircle2 size={18} color="#39ff14" className="flex-shrink-0 mt-0.5" />
                  </motion.div>
                  <p className="text-white/65 text-sm leading-relaxed">{r}</p>
                </motion.div>
              ))}
            </div>

            <motion.button
              className="flex items-center gap-3 px-7 py-3.5 rounded-xl text-[#39ff14] font-bold text-sm transition-all duration-300"
              style={{
                border: '1px solid rgba(57,255,20,0.5)',
                background: 'rgba(57,255,20,0.04)',
              }}
              whileHover={{
                background: 'rgba(57,255,20,1)',
                color: '#000',
                scale: 1.04,
                boxShadow: '0 0 25px rgba(57,255,20,0.4)',
              }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 15 }}
              animate={rightInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.72 }}
            >
              Let's Make an Impact
              <div className="w-7 h-7 rounded-full border border-current flex items-center justify-center">
                <ArrowRight size={13} />
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
