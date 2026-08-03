import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { value: '50+', label: 'Problems Explored' },
  { value: '12+', label: 'Solutions Built' },
  { value: '8+', label: 'Businesses Served' },
  { value: '100%', label: 'Real-World Focus' },
];

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="rounded-2xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-8"
          style={{
            background: 'rgba(10,10,10,0.95)',
            border: '1px solid rgba(57,255,20,0.1)',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
            >
              <motion.p
                className="text-3xl sm:text-4xl font-black text-[#39ff14]"
                style={{ textShadow: '0 0 20px rgba(57,255,20,0.4)' }}
              >
                {s.value}
              </motion.p>
              <p className="text-white/50 text-xs sm:text-sm mt-1 font-medium">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
