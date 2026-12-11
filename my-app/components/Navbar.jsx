"use client"
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about-us' },
  { label: 'Our Process', href: '#our-process' },
  { label: 'Contact', href: '#contact' },
  { label: 'Projects', href: '/projects' },

];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${scrolled ? 'navbar-blur' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* ── Logo ── */}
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

            {/* ── Desktop Nav Links ── */}
            <div className="hidden lg:flex items-center gap-7 xl:gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className={`nav-link text-sm font-medium pb-1 ${activeLink === link.label ? 'active text-white' : 'text-white/65'}`}
                  onClick={() => setActiveLink(link.label)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.2, duration: 0.4 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* ── CTA Button ── */}
            <motion.a 
              href="#contact"
              className="hidden lg:flex btn-primary items-center gap-2 px-5 py-2.5 text-sm font-bold"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Let's Talk
              <div className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center">
                <ArrowUpRight size={12} strokeWidth={2.5} />
              </div>
            </motion.a>

            {/* ── Mobile Hamburger ── */}
            <motion.button
              className="lg:hidden relative w-10 h-10 flex items-center justify-center text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.88 }}
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <X size={24} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Menu size={24} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Menu Overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 mobile-menu flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Background glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 50% 40%, rgba(57,255,20,0.06) 0%, transparent 60%)',
              }}
            />

            <div className="flex flex-col items-center gap-7 relative z-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="text-white/80 text-2xl font-semibold hover:text-[#39ff14] transition-colors duration-200"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.05, duration: 0.4 }}
                  onClick={() => {
                    setMobileOpen(false);
                    setActiveLink(link.label);
                  }}
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.button
                className="btn-primary flex items-center gap-2 px-10 py-3.5 text-base font-bold mt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Talk
                <ArrowUpRight size={16} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
