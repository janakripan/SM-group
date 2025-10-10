import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PortfolioSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const portfolioItems = [
    {
      id: 1,
      title: "Tech Startup Headquarters",
      category: "Silicon Valley Innovation Hub",
      description:
        "A dynamic workspace designed for a fast-growing tech company, featuring collaborative zones and cutting-edge technology integration.",
      image:
        "https://readdy.ai/api/search-image?query=modern%20executive%20office%20suite%20with%20premium%20furniture%2C%20glass%20conference%20table%2C%20ergonomic%20chairs%2C%20floor-to-ceiling%20windows%2C%20contemporary%20design%2C%20professional%20lighting%2C%20clean%20minimalist%20aesthetic%2C%20corporate%20environment&width=800&height=500&seq=portfolio1&orientation=landscape",
      stats: { area: "15,000 sq ft", employees: "200+", year: "2023" },
    },
    {
      id: 2,
      title: "Executive Corporate Suite",
      category: "Fortune 500 Headquarters",
      description:
        "Luxury executive offices that embody prestige and sophistication, designed for C-level leadership and high-stakes decision making.",
      image:
        "https://readdy.ai/api/search-image?query=modern%20tech%20startup%20office%20with%20open%20plan%20design%2C%20collaborative%20workspaces%2C%20standing%20desks%2C%20colorful%20furniture%2C%20creative%20environment%2C%20natural%20lighting%2C%20innovative%20layout%2C%20young%20professional%20atmosphere&width=800&height=500&seq=portfolio2&orientation=landscape",
      stats: { area: "25,000 sq ft", employees: "500+", year: "2023" },
    },
    {
      id: 3,
      title: "Creative Agency Studio",
      category: "Design & Innovation Space",
      description:
        "An inspiring creative environment that fosters innovation and collaboration, featuring flexible workspaces and artistic elements.",
      image:
        "https://readdy.ai/api/search-image?query=elegant%20law%20firm%20office%20with%20traditional%20furniture%2C%20leather%20chairs%2C%20wooden%20desks%2C%20professional%20atmosphere%2C%20sophisticated%20design%2C%20classic%20meets%20modern%2C%20prestigious%20environment%2C%20warm%20lighting&width=800&height=500&seq=portfolio3&orientation=landscape",
      stats: { area: "8,000 sq ft", employees: "75+", year: "2024" },
    },
    {
      id: 4,
      title: "Financial Services Center",
      category: "Corporate Excellence",
      description:
        "Professional workspace combining security, efficiency, and elegance for a leading financial institution's regional headquarters.",
      image:
        "https://readdy.ai/api/search-image?query=creative%20agency%20office%20with%20vibrant%20colors%2C%20flexible%20furniture%2C%20collaborative%20zones%2C%20artistic%20elements%2C%20inspiring%20workspace%2C%20modern%20design%2C%20creative%20atmosphere%2C%20dynamic%20layout%2C%20bright%20lighting&width=800&height=500&seq=portfolio4&orientation=landscape",
      stats: { area: "12,000 sq ft", employees: "300+", year: "2024" },
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % portfolioItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [portfolioItems.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % portfolioItems.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length
    );
  };

  return (
    <section
      id="gallery"
      className="relative py-16 bg-gradient-to-b from-gray-900 via-slate-800 to-gray-900 overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-br from-[#1f4ca0]/10 to-[#0a1b3d]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-br from-[#1f4ca0]/10 to-[#0a1b3d]/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-br from-[#225a96]/5 to-[#1f4ca0]/5 rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600/20 to-red-700/20 backdrop-blur-sm border border-red-400/30 rounded-full px-4 py-2 mb-4"
          >
            <i className="ri-gallery-line text-red-400"></i>
            <span className="text-red-300 font-medium text-sm"> Gallery</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4"
          >
            <span className="text-gray-100 mr-2"> Designed to</span>
            <span className="bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent">
              Inspire
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 ,}}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-base text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            Every project is a reflection of our vision — transforming raw metal into elegant, functional, and enduring designs. We take pride in creating pieces that inspire and elevate every space they touch.
          </motion.p>
        </motion.div>

        {/* Portfolio Slider */}
        <div className="relative">
          <div className="relative h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-slate-900 border border-gray-700/50">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0">
                  <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    src={portfolioItems[currentSlide].image}
                    alt={portfolioItems[currentSlide].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-slate-800/70 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-gray-900/40"></div>
                </div>

                {/* Content */}
                <div className="relative h-full flex items-center">
                  <div className="max-w-xl px-6 md:px-12">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="mb-3"
                    >
                      <span className="inline-flex items-center gap-1 bg-gradient-to-r from-red-600/30 to-red-700/30 backdrop-blur-sm border border-red-400/40 rounded-full px-3 py-1 text-xs font-medium text-red-300">
                        <i className="ri-building-line"></i>
                        {portfolioItems[currentSlide].category}
                      </span>
                    </motion.div>

                    <motion.h3
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight"
                    >
                      {portfolioItems[currentSlide].title}
                    </motion.h3>

                    <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="text-sm text-gray-300 mb-6 leading-relaxed"
                    >
                      {portfolioItems[currentSlide].description}
                    </motion.p>

                    {/* Project Stats */}
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      className="grid grid-cols-3 gap-4 mb-6"
                    >
                      <div className="text-center">
                        <div className="text-lg font-bold text-red-400 mb-1">
                          {portfolioItems[currentSlide].stats.area}
                        </div>
                        <div className="text-xs text-gray-400">Area</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-red-500 mb-1">
                          {portfolioItems[currentSlide].stats.employees}
                        </div>
                        <div className="text-xs text-gray-400">Employees</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-300 mb-1">
                          {portfolioItems[currentSlide].stats.year}
                        </div>
                        <div className="text-xs text-gray-400">Completed</div>
                      </div>
                    </motion.div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-5 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-red-400/25 whitespace-nowrap text-sm"
                    >
                      <span>View Project</span>
                      <i className="ri-arrow-right-line"></i>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-gray-800/80 backdrop-blur-sm border border-gray-600/50 rounded-full flex items-center justify-center text-gray-300 hover:text-red-400 hover:border-red-400/50 transition-all duration-300 z-10"
          >
            <i className="ri-arrow-left-line text-lg"></i>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-gray-800/80 backdrop-blur-sm border border-gray-600/50 rounded-full flex items-center justify-center text-gray-300 hover:text-red-400 hover:border-red-400/50 transition-all duration-300 z-10"
          >
            <i className="ri-arrow-right-line text-lg"></i>
          </button>

          <motion.div
            key={currentSlide}
            className="absolute bottom-4 left-4 flex space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {portfolioItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentSlide
                    ? "w-6 h-2 bg-gradient-to-r from-red-600 to-red-700"
                    : "w-2 h-2 bg-gray-600 hover:bg-gray-500"
                }`}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
