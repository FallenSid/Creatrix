import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, MessageSquare, Code2, Rocket, BarChart3, PenLine, ClipboardList } from 'lucide-react';

const steps = [
  {
    label: 'Understand',
    icon: Users,
    desc: 'We listen to your requirements, goals and ideas to understand exactly what you need.',
  },
  {
    label: 'Plan',
    icon: ClipboardList,
    desc: 'We define the scope, approach and timeline before getting to work.',
  },
  {
    label: 'Design & Build',
    icon: Code2,
    desc: 'We design and develop a solution tailored to your requirements.',
  },
  {
    label: 'Refine',
    icon: PenLine,
    desc: 'We review, test and make improvements based on your feedback.',
  },
  {
    label: 'Deliver',
    icon: Rocket,
    desc: 'We hand over the finished solution, ready for you to use.',
  },
];

export default function ProcessSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-20 lg:py-28" id="our-process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="rounded-2xl p-8 lg:p-14"
          style={{
            background: 'rgba(12, 12, 12, 0.95)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Header */}
          <div className="text-center mb-14">
            <motion.p
              className="text-[#39ff14] text-xs font-bold tracking-[3px] uppercase mb-3"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Our Process
            </motion.p>
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              From Conversation to Creation
            </motion.h2>
          </div>

          {/* Steps – horizontal on desktop, vertical on mobile */}
          <div className="relative">
            {/* Connector line desktop */}
            <div className="hidden lg:block absolute" style={{ top: 32, left: '10%', right: '10%', height: 1 }}>
              <motion.div
                className="h-full"
                style={{
                  background: 'linear-gradient(90deg, rgba(57,255,20,0.6) 0%, rgba(57,255,20,0.3) 50%, rgba(57,255,20,0.6) 100%)',
                  boxShadow: '0 0 8px rgba(57,255,20,0.3)',
                }}
                initial={{ scaleX: 0, originX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 1.4, delay: 0.5, ease: 'easeOut' }}
              />

              {/* Dashed connector overlay */}
              <motion.div
                className="absolute inset-0"
                style={{
                  background: 'repeating-linear-gradient(90deg, rgba(57,255,20,0.4) 0, rgba(57,255,20,0.4) 8px, transparent 8px, transparent 20px)',
                }}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.8 }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-4">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.label}
                    className="flex flex-col items-center text-center group cursor-default"
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                  >
                    {/* Numbered icon circle */}
                    <motion.div
                      className="relative w-16 h-16 rounded-full border-2 border-[#39ff14]/40 bg-black flex items-center justify-center mb-5 z-10"
                      whileHover={{ scale: 1.12, borderColor: 'rgba(57,255,20,0.9)' }}
                      style={{ boxShadow: '0 0 0 rgba(57,255,20,0)' }}
                      animate={inView ? {
                        boxShadow: [
                          '0 0 10px rgba(57,255,20,0.1)',
                          '0 0 25px rgba(57,255,20,0.35)',
                          '0 0 10px rgba(57,255,20,0.1)'
                        ]
                      } : {}}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
                    >
                      {/* Inner fill on hover */}
                      <div
                        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: 'radial-gradient(circle, rgba(57,255,20,0.08) 0%, transparent 70%)' }}
                      />
                      <Icon size={26} color="#39ff14" strokeWidth={1.5} />

                      {/* Step number badge */}
                      <div
                        className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#39ff14] text-black text-[10px] font-black flex items-center justify-center"
                      >
                        {i + 1}
                      </div>
                    </motion.div>

                    <p className="text-white font-bold text-sm mb-2">{step.label}</p>
                    <p className="text-white/45 text-xs leading-relaxed">{step.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
