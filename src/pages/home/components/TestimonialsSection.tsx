import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const reviews = [
  {
    id: 1,
    name: 'Ahmed Al Rashidi',
    location: 'Dubai, UAE',
    business: 'Sadeq Al Madeena Supermarket',
    businessIcon: 'ri-store-2-line',
    rating: 5,
    date: 'March 2024',
    content:
      'Honestly the best supermarket in the area. Always fresh produce, great prices and the staff are incredibly helpful. Been a loyal customer for years!',
    avatar: 'A',
    color: '#225a96',
  },
  {
    id: 2,
    name: 'Fatima Khalid',
    location: 'Sharjah, UAE',
    business: 'Sadeeq Al Madina MiniMart',
    businessIcon: 'ri-shopping-basket-line',
    rating: 5,
    date: 'January 2024',
    content:
      'Super convenient location, always stocked with everything I need. The minimart is clean, well-organised and the team is very friendly. My go-to for daily essentials.',
    avatar: 'F',
    color: '#d02b37',
  },
  {
    id: 3,
    name: 'Mohammed Yusuf',
    location: 'Abu Dhabi, UAE',
    business: 'Prime High Range Restaurant',
    businessIcon: 'ri-restaurant-line',
    rating: 5,
    date: 'February 2024',
    content:
      'Had a wonderful dining experience. The food was absolutely delicious — authentic flavours, generous portions and the service was top notch. Highly recommend to everyone!',
    avatar: 'M',
    color: '#225a96',
  },
  {
    id: 4,
    name: 'Sara Al Mansoori',
    location: 'Ajman, UAE',
    business: 'Sadeeq Al Madina Cafeteria',
    businessIcon: 'ri-cup-line',
    rating: 5,
    date: 'April 2024',
    content:
      'Love the cafeteria! Quick service, affordable meals, and the food is always fresh and tasty. Great place for a quick lunch. The biriyani is absolutely amazing.',
    avatar: 'S',
    color: '#d02b37',
  },
  {
    id: 5,
    name: 'Khalid Ibrahim',
    location: 'Ras Al Khaimah, UAE',
    business: 'SM Chai',
    businessIcon: 'ri-leaf-line',
    rating: 5,
    date: 'May 2024',
    content:
      'Best karak chai in the UAE, no competition! The taste is always consistent, exactly the way I like it. A must-visit for every tea lover. Keeps me coming back every morning.',
    avatar: 'K',
    color: '#225a96',
  },
];

const stats = [
  { value: '40+', label: 'Years of Excellence', icon: 'ri-award-line' },
  { value: '11', label: 'Supermarkets', icon: 'ri-store-2-line' },
  { value: '16', label: 'Grocery Stores', icon: 'ri-shopping-basket-line' },
  { value: '9', label: 'Restaurants', icon: 'ri-restaurant-line' },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goTo = (idx: number) => {
    setCurrent(idx);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };
  const next = () => goTo((current + 1) % reviews.length);
  const prev = () => goTo((current - 1 + reviews.length) % reviews.length);

  const active = reviews[current];

  return (
    <motion.section
      ref={ref}
      id="testimonials"
      className="relative py-24 overflow-hidden bg-gradient-to-br from-[#225a96] via-[#1a4670] to-[#0f2d47]"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-br from-[#d02b37]/15 to-[#ff6b7a]/10 rounded-full blur-3xl animate-pulse [will-change:opacity]" />
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-tr from-[#225a96]/20 to-[#0f2d47]/15 rounded-full blur-2xl animate-float [will-change:transform]" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-[#1a4670]/20 via-transparent to-transparent rounded-full" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(245,245,245,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(245,245,245,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 border border-white/10"
            style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)' }}>
            <i className="ri-star-fill text-yellow-400 text-sm" />
            <span className="text-white/70 font-semibold text-xs tracking-widest uppercase">Customer Reviews</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            What Our Customers Say
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            Real experiences from real people — the communities we proudly serve every day across the UAE.
          </p>
        </motion.div>

        {/* ── Review Card ── */}
        <motion.div
          className="max-w-3xl mx-auto mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div
            className="relative rounded-3xl overflow-hidden p-8 md:p-12"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(20px)',
              minHeight: '340px',
            }}
          >
            {/* Giant quote mark */}
            <div className="absolute top-6 right-8 text-[120px] leading-none font-serif select-none pointer-events-none"
              style={{ color: 'rgba(255,255,255,0.04)', lineHeight: 1 }}>
              "
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                {/* Business badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8"
                  style={{
                    background: `${active.color}18`,
                    border: `1px solid ${active.color}40`,
                  }}>
                  <i className={`${active.businessIcon} text-xs`} style={{ color: active.color }} />
                  <span className="text-xs font-semibold tracking-wider uppercase"
                    style={{ color: active.color }}>
                    {active.business}
                  </span>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(active.rating)].map((_, i) => (
                    <motion.i
                      key={i}
                      className="ri-star-fill text-yellow-400 text-lg"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.06, duration: 0.3 }}
                    />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-white/85 text-xl md:text-2xl font-light leading-relaxed mb-10 italic"
                  style={{ fontFamily: 'Georgia, serif' }}>
                  "{active.content}"
                </p>

                {/* Reviewer info */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${active.color}, ${active.color}bb)` }}
                  >
                    {active.avatar}
                  </div>
                  <div>
                    <div className="text-white font-bold text-base leading-tight"
                      style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                      {active.name}
                    </div>
                    <div className="text-white/45 text-sm flex items-center gap-2 mt-0.5">
                      <i className="ri-map-pin-line text-xs" />
                      {active.location}
                      <span className="text-white/25">·</span>
                      {active.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6 px-2">
            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((r, i) => (
                <button key={i} onClick={() => goTo(i)}
                  className="rounded-full transition-all duration-400"
                  style={{
                    width: i === current ? '28px' : '8px',
                    height: '8px',
                    background: i === current ? active.color : 'rgba(255,255,255,0.25)',
                  }} />
              ))}
            </div>
            {/* Arrows */}
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                onClick={prev}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <i className="ri-arrow-left-line text-white" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                onClick={next}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <i className="ri-arrow-right-line text-white" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* ── Stats Bar ── */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="text-center rounded-2xl py-6 px-4"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <motion.i
                className={`${stat.icon} text-2xl mb-3 block`}
                style={{ color: i % 2 === 0 ? '#225a96' : '#d02b37' }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
              />
              <div className="text-2xl md:text-3xl font-bold text-white mb-1"
                style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                {stat.value}
              </div>
              <div className="text-white/45 text-xs uppercase tracking-widest font-medium"
                style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
