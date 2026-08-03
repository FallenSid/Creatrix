"use client"

import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import Image from "next/image";

// const floatingLabels = [
//   { text: 'Real Conversations', pos: { top: '10%', left: '35%' }, dotPos: 'right', delay: 0.8 },
//   { text: 'Real Solutions', pos: { top: '22%', right: '-2%' }, dotPos: 'left', delay: 1.0 },
//   { text: 'Real Problems', pos: { top: '54%', left: '22%' }, dotPos: 'right', delay: 1.2 },
//   { text: 'Real Impact', pos: { bottom: '22%', right: '0%' }, dotPos: 'left', delay: 1.4 },
// ];

const floatingLabels = [
  {
    text: "Real Conversations",
    pos: {
      top: "0%",
      left: "0%",
      transform: "translateX(-50%)",
    },
    dotPos: "right",
  },
  {
    text: "Real Solutions",
    pos: {
      top: "20%",
      right: "-18%",
    },
    dotPos: "left",
  },
  {
    text: "Real Problems",
    pos: {
      top: "56%",
      left: "-24%",
    },
    dotPos: "right",
  },
  {
    text: "Real Impact",
    pos: {
      bottom: "-2%",
      left: "50%",
      transform: "translateX(-50%)",
    },
    dotPos: "left",
  },
];

function HeroLogo() {
  return (
    <div className="hero-logo-container mx-auto relative" style={{ width: 340, height: 340 }}>
      {/* Outer ambient glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(57,255,20,0.2) 0%, rgba(57,255,20,0.05) 40%, transparent 70%)',
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Outermost dashed orbit */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: '-15%',
          border: '1px dashed rgba(57,255,20,0.2)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        {/* Small dot on this ring */}
        <motion.div
          className="absolute w-2 h-2 rounded-full bg-[#39ff14]/60"
          style={{ top: '10%', left: '50%', marginLeft: -4, boxShadow: '0 0 6px rgba(57,255,20,0.6)' }}
        />
      </motion.div>

      {/* Ring 1 – main rotating */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: 0,
          border: '2px solid rgba(57,255,20,0.5)',
          borderTopColor: 'transparent',
          borderLeftColor: 'transparent',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      >
        {/* Dot on ring 1 */}
        <motion.div
          className="absolute w-3 h-3 rounded-full bg-[#39ff14]"
          style={{ top: -6, left: '50%', marginLeft: -6, boxShadow: '0 0 12px rgba(57,255,20,1)' }}
        />
      </motion.div>

      {/* Ring 2 – inner counter-rotating */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: '14%',
          border: '1px solid rgba(57,255,20,0.3)',
          borderBottomColor: 'transparent',
          borderRightColor: 'transparent',
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      >
        <motion.div
          className="absolute w-2 h-2 rounded-full bg-[#39ff14]/80"
          style={{ bottom: -4, right: '10%', boxShadow: '0 0 8px rgba(57,255,20,0.8)' }}
        />
      </motion.div>

      {/* Center floating logo */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="relative">
          {/* Holographic platform base */}
          <motion.div
            className="absolute -bottom-6 left-1/2 -translate-x-1/2"
            style={{
              width: 180,
              height: 20,
              background: 'radial-gradient(ellipse, rgba(57,255,20,0.6) 0%, transparent 70%)',
              filter: 'blur(12px)',
            }}
            animate={{ opacity: [0.3, 0.9, 0.3], scaleX: [0.8, 1.1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Main circle */}
          <div
            className="w-44 h-44 md:w-52 md:h-52 rounded-full flex items-center justify-center relative"
            style={{
              background: 'radial-gradient(circle at 35% 30%, rgba(30,60,30,0.8), rgba(5,15,5,0.9), #000)',
              border: '3px solid rgba(57, 255, 20, 0.7)',
              boxShadow: '0 0 40px rgba(57,255,20,0.3), 0 0 80px rgba(57,255,20,0.15), inset 0 0 40px rgba(57,255,20,0.05)',
            }}
          >
            {/* Inner decorative ring */}
            <div
              className="absolute inset-3 rounded-full"
              style={{ border: '1px solid rgba(57,255,20,0.15)' }}
            />

            {/* Inner glow */}
            <div
              className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(57,255,20,0.08) 0%, transparent 60%)' }}
            />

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
        </div>
      </motion.div>

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * 360;
        const radius = 47 + (i % 3) * 5;
        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#39ff14]"
            style={{
              width: i % 4 === 0 ? 4 : 2,
              height: i % 4 === 0 ? 4 : 2,
              top: `${50 + Math.sin((angle * Math.PI) / 180) * radius}%`,
              left: `${50 + Math.cos((angle * Math.PI) / 180) * radius}%`,
              boxShadow: '0 0 4px rgba(57,255,20,0.8)',
            }}
            animate={{
              opacity: [0.2, 0.9, 0.2],
              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: 2 + (i * 0.25),
              repeat: Infinity,
              delay: i * 0.15,
            }}
          />
        );
      })}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      id="home"
      style={{
        background: 'radial-gradient(ellipse 70% 60% at 70% 40%, rgba(57,255,20,0.06) 0%, transparent 60%)',
      }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(57,255,20,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.025) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Subtle horizontal scan lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px w-full"
            style={{
              top: `${20 + i * 22}%`,
              background: `linear-gradient(90deg, transparent 0%, rgba(57,255,20,${0.03 + i * 0.01}) 30%, rgba(57,255,20,${0.06 + i * 0.01}) 50%, rgba(57,255,20,${0.03 + i * 0.01}) 70%, transparent 100%)`,
            }}
            animate={{ x: ['-3%', '3%', '-3%'] }}
            transition={{ duration: 10 + i * 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-6 items-center">

          {/* ── Left ── */}
          <div className="space-y-7">
            {/* Tagline */}
            <motion.p
              className="text-[#39ff14] text-xs sm:text-sm font-bold tracking-[3px] uppercase neon-text-glow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              We Discover. We Create. We Transform.
            </motion.p>

            {/* Main headline */}
            <div>
              <motion.h1
                className="text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] font-black leading-[1.06] text-white"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                We don't build
                <br />
                products first.
              </motion.h1>

              <motion.h1
                className="text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4rem] font-black leading-[1.06] text-[#39ff14] mt-2"
                style={{ textShadow: '0 0 40px rgba(57,255,20,0.35)' }}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
              >
                We discover
                <br />
                <span className="relative inline-block">
                  problems first.
                  <motion.span
                    className="absolute -bottom-1 left-0 rounded-full"
                    style={{
                      height: 3,
                      background: '#39ff14',
                      boxShadow: '0 0 12px rgba(57,255,20,0.8)',
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1, delay: 1.3, ease: 'easeOut' }}
                  />
                </span>
              </motion.h1>
            </div>

            {/* Description */}
            <motion.p
              className="text-white/55 text-base sm:text-lg leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              We explore markets, talk to real people, uncover meaningful problems and build tech solutions that create real impact.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
            >
              <motion.button
                className="btn-primary flex items-center gap-2 px-7 py-3.5 text-sm font-bold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start a Conversation
                <div className="w-7 h-7 rounded-full bg-black/20 flex items-center justify-center">
                  <ArrowUpRight size={15} />
                </div>
              </motion.button>

              <motion.button
                className="btn-secondary flex items-center gap-3 px-6 py-3.5 text-sm font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center shrink-0">
                  <Play size={13} fill="white" strokeWidth={0} />
                </div>
                Watch Our Journey
              </motion.button>
            </motion.div>
          </div>

          {/* ── Right – Animated Logo ── */}
          <div className="relative flex justify-center lg:justify-end lg:pr-8">
            <div className="relative">
              <HeroLogo />

              {/* Floating labels */}
              {floatingLabels.map((label, i) => (
                <motion.div
                  key={label.text}
                  className="floating-label hidden sm:flex items-center gap-2"
                  style={{ position: 'absolute', ...label.pos }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: label.delay }}
                >
                  {label.dotPos === 'right' && (
                    <>
                      <span className="text-xs sm:text-sm font-medium">{label.text}</span>
                      <span className="text-white/40 font-bold text-lg leading-none">—</span>
                      <motion.span
                        className="w-2 h-2 rounded-full bg-[#39ff14] shrink-0"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                      />
                    </>
                  )}
                  {label.dotPos === 'left' && (
                    <>
                      <motion.span
                        className="w-2 h-2 rounded-full bg-[#39ff14] shrink-0"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                      />
                      <span className="text-white/40 font-bold text-lg leading-none">—</span>
                      <span className="text-xs sm:text-sm font-medium">{label.text}</span>
                    </>
                  )}
                </motion.div>
              ))}

              {/* Bottom platform glow */}
              <motion.div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full"
                style={{
                  width: 200,
                  height: 60,
                  background: 'radial-gradient(ellipse, rgba(57,255,20,0.4) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                }}
                animate={{ opacity: [0.3, 0.7, 0.3], scaleX: [0.8, 1.1, 0.8] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
