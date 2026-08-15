import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, ArrowRight, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

const companyLinks = ['About Us', 'Our Process', 'Contact'];
const resourceLinks = ['Our Work', 'Our Process', 'FAQs', 'Contact'];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <footer className="border-t border-white\[0.06\] pt-16 pb-8" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-14">

          {/* Brand */}
          <motion.div
            className="lg:col-span-1 space-y-5"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {/* Logo */}
            <motion.a
                          href="#home"
                          className="flex items-center gap-2.5 shrink-0"
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                        >
                          {/* Logo mark */}
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center relative overflow-hidden shrink-0"
                            style={{
                              border: '2px solid #39ff14',
                              background: 'radial-gradient(circle at 35% 35%, rgba(30,60,20,0.8), #000)',
                              boxShadow: '0 0 15px rgba(57,255,20,0.35)',
                            }}
                          >
            
                            <div
                              className="absolute inset-0 rounded-full overflow-hidden border-2 border-[#39ff14]/50"
                              style={{
                                boxShadow:
                                  "0 0 50px rgba(57,255,20,0.4), 0 0 100px rgba(57,255,20,0.15), inset 0 0 30px rgba(57,255,20,0.05)",
                              }}
                            >
                              <Image
                                src="/images/creatrix-logo.jpeg"
                                alt="Creatrix Orb"
                                fill
                                className="object-cover"
                                priority
                              />
                              <div className="absolute inset-0 bg-linear-to-br from-[#39ff14]/8 to-black/20" />
                            </div>
                            
                          </div>
                          <span className="text-white font-extrabold text-lg tracking-wider">CREATRIX</span>
                        </motion.a>


        <div className="space-y-1">
          <p className="text-white/50 text-xs">Designing ideas.</p>
          <p className="text-white/50 text-xs">Building solutions.</p>
          <p className="text-white/50 text-xs">Delivering results.</p>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-3">
          {[
            // { label: 'LI', href: '#' },
            { label: 'IG', href: 'https://www.instagram.com/creatrix106' },
            { label: 'YT', href: 'https://youtube.com/@creatrix106' },
            { label: 'X', href: 'https://x.com/creatrix106' },
            { label: '✉', href:"mailto:creatrix106@gmail.com"},
          ].map(({ label, href }, i) => (
            <motion.a
              key={i}
              href={href}
              className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:border-[#39ff14] hover:text-[#39ff14] transition-all duration-300 text-xs font-bold"
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              {label}
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Company */}
      <motion.div
        className="space-y-5"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <h4 className="text-white font-semibold text-sm">Company</h4>
        <ul className="space-y-3">
          {companyLinks.map((link) => (
            <li key={link}>
              <a href="#" className="text-white/50 text-sm hover:text-[#39ff14] transition-colors duration-200">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Resources */}
      <motion.div
        className="space-y-5"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <h4 className="text-white font-semibold text-sm">Resources</h4>
        <ul className="space-y-3">
          {resourceLinks.map((link) => (
            <li key={link}>
              <a href="#" className="text-white/50 text-sm hover:text-[#39ff14] transition-colors duration-200">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Connect */}
      <motion.div
        className="space-y-5"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h4 className="text-white font-semibold text-sm">Connect</h4>
        <ul className="space-y-4">
          <li className="flex items-center gap-3">
            <Mail size={14} color="#39ff14" />
            <a href="mailto:creatrix106@gmail.com" className="text-white/50 text-sm hover:text-[#39ff14] transition-colors">
              creatrix106@gmail.com
            </a>
          </li>
          <li className="flex items-center gap-3">
            <Phone size={14} color="#39ff14" />
            <a href="tel:+919555820610" className="text-white/50 text-sm hover:text-[#39ff14] transition-colors">
              +91 8081964829 <br />
              +91 9555820610
            </a>
          </li>
          <li className="flex items-center gap-3">
            <MapPin size={14} color="#39ff14" />
            <span className="text-white/50 text-sm">India</span>
          </li>
        </ul>
      </motion.div>

      {/* Newsletter */}
      <motion.div
        className="space-y-5"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.25 }}
      >
        <h4 className="text-white font-semibold text-sm">Stay Updated</h4>
        <p className="text-white/50 text-xs leading-relaxed">
          Get our latest updates and stories from the field.
        </p>
        <div className="flex">
          <input
            type="email"
            placeholder="Enter your email"
            className="newsletter-input flex-1 min-w-0"
          />
          <motion.button
            className="bg-[#39ff14] hover:bg-[#2de010] text-black p-3 rounded-r-lg flex items-center justify-center transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowRight size={16} strokeWidth={2.5} />
          </motion.button>
        </div>
      </motion.div>
    </div>

        {/* Bottom bar */ }
  <motion.div
    className="border-t border-white\[0.06\] pt-8 text-center"
    initial={{ opacity: 0 }}
    animate={inView ? { opacity: 1 } : {}}
    transition={{ duration: 0.6, delay: 0.4 }}
  >
    <p className="text-white/30 text-sm">© 2026 Creatrix. All rights reserved.</p>
  </motion.div>
      </div >
    </footer >
  );
}
