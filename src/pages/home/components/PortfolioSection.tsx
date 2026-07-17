import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const businesses = [
  {
    id: 1,
    name: "Sadeq Al Madeena Supermarket",
    category: "Supermarket",
    tagline: "Your trusted neighbourhood supermarket",
    image: "/assets/Gallery/gal4.jpeg",
    icon: "ri-store-2-line",
    accent: "#225a96",
  },
  {
    id: 2,
    name: "Sadeeq Al Madina MiniMart",
    category: "MiniMart",
    tagline: "Convenience at every corner",
    image: "/assets/Gallery/gal1.jpeg",
    icon: "ri-shopping-basket-line",
    accent: "#d02b37",
  },
  {
    id: 3,
    name: "Prime High Range Restaurant",
    category: "Restaurant",
    tagline: "Dining excellence redefined",
    image: "/assets/Gallery/gal2.jpeg",
    icon: "ri-restaurant-line",
    accent: "#225a96",
  },
  {
    id: 4,
    name: "Sadeeq Al Madina Cafeteria",
    category: "Cafeteria",
    tagline: "Fresh food, warm hospitality",
    image: "/assets/Gallery/gal3.jpeg",
    icon: "ri-cup-line",
    accent: "#d02b37",
  },
  {
    id: 5,
    name: "SM Chai",
    category: "Café",
    tagline: "A perfect cup, every time",
    image: "/assets/Gallery/gal5.jpeg",
    icon: "ri-leaf-line",
    accent: "#225a96",
  },
];

export default function PortfolioSection() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % businesses.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const goTo = (idx: number) => {
    setCurrent(idx);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };
  const next = () => goTo((current + 1) % businesses.length);
  const prev = () => goTo((current - 1 + businesses.length) % businesses.length);

  const active = businesses[current];

  return (
    <motion.section
      ref={ref}
      id="portfolio"
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(160deg, #0a0e1a 0%, #0f1929 60%, #0a0e1a 100%)" }}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
    >
      {/* Decorative orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(34,90,150,0.6) 0%, transparent 70%)" }} />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(208,43,55,0.5) 0%, transparent 70%)" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 border border-white/10"
            style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)" }}>
            <i className="ri-building-line text-[#d02b37] text-sm" />
            <span className="text-white/70 font-semibold text-xs tracking-widest uppercase">
               Businesses
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
            Our Businesses
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
            Serving communities across the UAE through a family of trusted brands in retail, dining, and hospitality.
          </p>
        </motion.div>

        {/* Main Showcase */}
        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Sidebar nav */}
          <div className="hidden lg:flex flex-col gap-3 lg:col-span-1">
            {businesses.map((b, i) => (
              <motion.button
                key={b.id}
                onClick={() => goTo(i)}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300"
                style={{
                  background: i === current ? "rgba(255,255,255,0.08)" : "transparent",
                  border: `1px solid ${i === current ? "rgba(255,255,255,0.15)" : "transparent"}`,
                }}
              >
                <div
                  className="w-1.5 h-6 rounded-full flex-shrink-0 transition-all duration-300"
                  style={{ background: i === current ? b.accent : "rgba(255,255,255,0.2)" }}
                />
                <div>
                  <div className="text-white text-xs font-semibold leading-tight"
                    style={{ opacity: i === current ? 1 : 0.5 }}>{b.name}</div>
                  <div className="text-white/40 text-[10px] uppercase tracking-wider mt-0.5">{b.category}</div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Main image card */}
          <div className="lg:col-span-4 relative">
            <div className="relative rounded-3xl overflow-hidden" style={{ height: "520px" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={active.image}
                    alt={active.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.1) 70%)" }} />
                </motion.div>
              </AnimatePresence>

              {/* Category badge top-left */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`badge-${current}`}
                  className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.15)" }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <i className={`${active.icon} text-sm`} style={{ color: active.accent }} />
                  <span className="text-white text-xs font-semibold tracking-widest uppercase">{active.category}</span>
                </motion.div>
              </AnimatePresence>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`info-${current}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight"
                      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                      {active.name}
                    </h3>
                    <p className="text-white/60 text-base"
                      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                      {active.tagline}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Dots + Arrows row */}
                <div className="flex items-center justify-between mt-6">
                  <div className="flex gap-2">
                    {businesses.map((_, i) => (
                      <button key={i} onClick={() => goTo(i)}
                        className="transition-all duration-300 rounded-full"
                        style={{
                          width: i === current ? "28px" : "8px",
                          height: "8px",
                          background: i === current ? active.accent : "rgba(255,255,255,0.3)",
                        }} />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={prev}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                      style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
                      <i className="ri-arrow-left-line text-white" />
                    </button>
                    <button onClick={next}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                      style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
                      <i className="ri-arrow-right-line text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile thumbnail strip */}
            <div className="flex lg:hidden gap-3 mt-4 overflow-x-auto pb-2">
              {businesses.map((b, i) => (
                <button key={b.id} onClick={() => goTo(i)}
                  className="flex-shrink-0 transition-all duration-300"
                  style={{ opacity: i === current ? 1 : 0.4 }}>
                  <div className="w-16 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300"
                    style={{ borderColor: i === current ? b.accent : "transparent" }}>
                    <img src={b.image} alt={b.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
