import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function CoreValuesSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById('core-values');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const coreValues = [
    {
      icon: "✨",
      title: "Elevating Experiences",
      description: "We continuously strive to exceed expectations, creating memorable moments in every customer interaction."
    },
    {
      icon: "❤️",
      title: "Customer-Centric Excellence",
      description: "Our customers are at the heart of everything we do, driving our dedication to quality and service."
    },
    {
      icon: "💡",
      title: "Continuous Innovation",
      description: "We embrace change and innovation, constantly evolving to meet dynamic community needs."
    }
  ];

  // Framer Motion Variants
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, delay: i * 0.2, ease: "easeOut" }
    }),
    hover: {
      scale: 1.02,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  const glowOrbsVariants = {
    rest: { opacity: 0 },
    hover: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const glassShineVariants = {
    rest: { x: "-200%", opacity: 0 },
    hover: { x: "400%", opacity: 1, transition: { duration: 0.8, ease: "easeInOut" } }
  };

  const bottomBorderVariants = {
    rest: { opacity: 0, scaleX: 0.8 },
    hover: { opacity: 1, scaleX: 1, transition: { duration: 0.4, ease: "easeOut" } }
  };

  const iconVariants = {
    rest: { scale: 1, y: 0 },
    hover: { scale: 1.15, y: -6, transition: { duration: 0.4, type: "spring", stiffness: 400, damping: 15 } }
  };

  const textVariants = {
    rest: { 
      color: "#ffffff",
      backgroundImage: "linear-gradient(to right, #ffffff, #ffffff)",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
    },
    hover: { 
      color: "transparent",
      backgroundImage: "linear-gradient(to right, #60a5fa, #ec4899)", 
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      transition: { duration: 0.3 } 
    }
  };

  const pVariants = {
    rest: { color: "#d1d5db" },
    hover: { color: "#ffffff", transition: { duration: 0.3 } }
  };

  return (
    <section id="core-values" className="py-24 bg-[#0d1326] relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-radial from-red-500/10 via-transparent to-transparent opacity-50 blur-3xl mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-radial from-blue-500/10 via-transparent to-transparent opacity-50 blur-3xl mix-blend-screen" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
            <div className="w-2 h-2 rounded-full bg-red-500 mr-2" />
            <span className="text-white text-xs font-semibold tracking-wider uppercase">
              Our Foundation
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">
            Core Values
          </h2>
          
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            The principles that drive our commitment to excellence and innovation.
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mt-8" />
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {coreValues.map((value, index) => (
            <motion.div
              key={value.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              whileHover="hover"
              initial="rest"
              className="bg-white/5 border border-white/10 rounded-[2rem] p-10 backdrop-blur-sm flex flex-col items-center text-center relative overflow-hidden cursor-pointer"
            >
              {/* Soft background glow orbs on hover */}
              <motion.div variants={glowOrbsVariants} className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
              <motion.div variants={glowOrbsVariants} className="absolute -bottom-20 -left-20 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl" />
              
              {/* Sweeping glass shine effect */}
              <motion.div variants={glassShineVariants} className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              
              {/* Bottom gradient border line */}
              <motion.div variants={bottomBorderVariants} className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-center" />
              
              <motion.div variants={iconVariants} className="text-4xl mb-6 relative z-10 drop-shadow-md">
                {value.icon}
              </motion.div>
              
              <motion.h3 variants={textVariants} className="text-xl font-bold mb-4 relative z-10 bg-clip-text">
                {value.title}
              </motion.h3>
              
              <motion.p variants={pVariants} className="text-sm leading-relaxed relative z-10">
                {value.description}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
