import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';

const teamMembers = [
  {
    name: 'Ayoob Narippatta',
    designation: 'Founder & Managing Director',
    image: '/assets/teams/ayoob.png',
    role: 'Leadership',
  },
  {
    name: 'Jabir Parathodika',
    designation: 'Partner / Chairman',
    image: '/assets/teams/jabir.png',
    role: 'Leadership',
  },
  {
    name: 'Aboobacker Sideeq',
    designation: 'Commercial Manager & Partner',
    image: '/assets/teams/aboobacker.png',
    role: 'Operations',
  },
  {
    name: 'Samrood',
    designation: 'Partner & Marketing Manager',
    image: '/assets/teams/samrood.png',
    role: 'Marketing',
  },
  {
    name: 'Sinsarul Haque',
    designation: 'General Manager & Partner',
    image: '/assets/teams/sinasul.png',
    role: 'Management',
  },
  {
    name: 'Mohammed Shibili',
    designation: 'Operations Manager',
    image: '/assets/teams/mohammed-shibi.png',
    role: 'Operations',
  },
];

// ── Framer variants ──────────────────────────────────────────────
const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const headerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const pillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ── TeamCard ─────────────────────────────────────────────────────
function TeamCard({ member, index }: { member: typeof teamMembers[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
      className="relative flex flex-col cursor-pointer select-none"
      style={{
        background: 'rgba(255,255,255,1)',
        borderRadius: '1.5rem',
        boxShadow: '0 4px 24px 0 rgba(34,90,150,0.07), 0 1px 4px 0 rgba(208,43,55,0.04)',
        overflow: 'hidden',
      }}
    >
      {/* ── Animated gradient border glow ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-20"
        animate={hovered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          borderRadius: '1.5rem',
          boxShadow: '0 0 0 1.5px rgba(34,90,150,0.4), 0 12px 48px rgba(34,90,150,0.14)',
        }}
      />

      {/* ── Image: 3:4 aspect ratio ── */}
      <div
        className="relative overflow-hidden w-full flex-shrink-0"
        style={{ aspectRatio: '3 / 4', background: '#e8eef5' }}
      >
        <motion.img
          src={member.image}
          alt={member.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-top"
          animate={hovered ? { scale: 1.07 } : { scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Soft vignette bottom — always present, just subtle */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(26,70,112,0.18) 0%, transparent 40%)',
          }}
        />

        {/* Hover overlay deepens */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={hovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            background:
              'linear-gradient(to top, rgba(26,70,112,0.38) 0%, rgba(26,70,112,0.06) 45%, transparent 70%)',
          }}
        />

        {/* Glass shine sweep */}
        <motion.div
          className="pointer-events-none"
          initial={{ x: '-200%', opacity: 0 }}
          animate={hovered ? { x: '400%', opacity: 1 } : { x: '-200%', opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            width: '40%',
            transform: 'skewX(-14deg)',
            background:
              'linear-gradient(to right, transparent, rgba(255,255,255,0.16), transparent)',
          }}
        />

        {/* Role badge — appears on hover */}
        <motion.div
          className="absolute top-4 left-4 z-10"
          animate={hovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <span
            className="text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.22)',
              backdropFilter: 'blur(10px)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.35)',
            }}
          >
            {member.role}
          </span>
        </motion.div>
      </div>

      {/* ── Info area — below the image, never overlapping ── */}
      <div className="relative flex flex-col items-center text-center px-6 pt-5 pb-6 bg-white flex-shrink-0">
        {/* Animated top accent line */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2px]"
          animate={hovered ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: 'linear-gradient(to right, #225a96, #d02b37)',
            transformOrigin: 'center',
          }}
        />

        <motion.h3
          className="font-bold mb-1"
          style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '1.1rem', lineHeight: 1.3 }}
          animate={hovered ? { color: '#225a96' } : { color: '#111827' }}
          transition={{ duration: 0.3 }}
        >
          {member.name}
        </motion.h3>

        <motion.p
          className="text-[12px] font-semibold tracking-widest uppercase leading-tight"
          style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
          animate={hovered ? { color: '#d02b37' } : { color: '#9ca3af' }}
          transition={{ duration: 0.3 }}
        >
          {member.designation}
        </motion.p>
      </div>
    </motion.article>
  );
}

// ── TeamSection ───────────────────────────────────────────────────
export default function TeamSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.section
      ref={ref}
      id="team"
      variants={sectionVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #f5f7ff 0%, #ffffff 50%, #fef0f0 100%)' }}
    >
      {/* Background decorative orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full blur-3xl opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(34,90,150,0.13) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full blur-3xl opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(208,43,55,0.10) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(34,90,150,0.08) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Section Header ── */}
        <div className="text-center mb-20">
          <motion.div variants={pillVariants} className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 border" style={{ background: 'linear-gradient(135deg, rgba(34,90,150,0.08), rgba(208,43,55,0.08))', borderColor: 'rgba(34,90,150,0.18)' }}>
            <i className="ri-team-line text-[#d02b37] text-base" />
            <span className="text-[#225a96] font-semibold text-xs tracking-widest uppercase" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              Our Professionals
            </span>
          </motion.div>

          <motion.h2
            variants={headerVariants}
            className="font-bold mb-5 tracking-tight"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: '#225a96' }}
          >
            Meet Our Team
          </motion.h2>

          <motion.p
            variants={headerVariants}
            className="text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#1a4670', fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            Meet the passionate professionals whose expertise, dedication, and commitment have built Sadeeq Al Madeena into a trusted name across the UAE.
          </motion.p>

          {/* Decorative divider */}
          <motion.div
            variants={headerVariants}
            className="flex items-center justify-center gap-3 mt-8"
          >
            <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(34,90,150,0.4))' }} />
            <div className="w-2 h-2 rounded-full" style={{ background: '#d02b37' }} />
            <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(208,43,55,0.4))' }} />
          </motion.div>
        </div>

        {/* ── Team Grid ── */}
        <AnimatePresence>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <TeamCard key={member.name} member={member} index={index} />
            ))}
          </div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
