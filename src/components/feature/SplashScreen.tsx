import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from '../../../public/assets/logo.png'

const logoUrl = "/public/favicon.png";

// ✅ Define props interface
interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [isExiting, setIsExiting] = useState<boolean>(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 5000);

    const finishTimer = setTimeout(() => {
      onFinish();
    }, 6500);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  // 🌈 Cinematic background with breathing animation
  const backgroundVariants = {
    initial: {
      background:
        "radial-gradient(circle at 30% 40%, #0c4a6e 0%, #1e3a8a 30%, #312e81 60%, #4c1d95 100%)",
    },
    animate: {
      background: [
        "radial-gradient(circle at 30% 40%, #0c4a6e 0%, #1e3a8a 30%, #312e81 60%, #4c1d95 100%)",
        "radial-gradient(circle at 70% 60%, #1e3a8a 0%, #6366f1 25%, #a855f7 50%, #dc2626 100%)",
        "radial-gradient(circle at 50% 50%, #7c2d12 0%, #991b1b 30%, #dc2626 50%, #e11d48 100%)",
        "radial-gradient(circle at 40% 30%, #dc2626 0%, #db2777 40%, #6366f1 70%, #1e3a8a 100%)",
      ],
      scale: [1, 1.05, 1, 1.05, 1],
      transition: {
        background: { duration: 8, ease: "easeInOut", repeat: Infinity },
        scale: { duration: 4, ease: "easeInOut", repeat: Infinity },
      },
    },
    exit: {
      opacity: 0,
      scale: 1.3,
      filter: "blur(30px)",
      transition: {
        duration: 1.5,
        ease: "easeIn",
      },
    },
  };

  // Container animation with 3D entrance
  const containerVariants = {
    initial: { opacity: 0, scale: 0.3, rotateY: -180, filter: "blur(20px)" },
    animate: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        duration: 1.5,
        delay: 0.5,
      },
    },
    exit: {
      opacity: 0,
      scale: 1.15,
      filter: "blur(30px)",
      transition: { duration: 1.5, ease: "easeIn" },
    },
  };

  // Logo container with glowing border
  const logoContainerVariants = {
    initial: { scale: 0, rotate: -360, opacity: 0 },
    animate: {
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 12,
        duration: 2,
        delay: 0.8,
      },
    },
    exit: {
      opacity: 0,
      scale: 1.2,
      transition: { duration: 1.5, ease: "easeIn" },
    },
  };

  // Logo with breathing effect
  const logoVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        delay: 1,
        type: "spring",
        stiffness: 150,
        damping: 10,
      },
    },
  };

  // Floating effect
  const floatingVariants = {
    animate: {
      y: [-5, 5, -5],
      rotate: [-1, 1, -1],
      transition: { duration: 4, ease: "easeInOut", repeat: Infinity },
    },
  };

  // Ambient light pulses
  const ambientPulseVariants = {
    animate: {
      scale: [0.8, 1.2, 0.8],
      opacity: [0.15, 0.3, 0.15],
      transition: { duration: 4, ease: "easeInOut", repeat: Infinity },
    },
  };

  // Particle system
  const particles = [
    { color: "#3b82f6", delay: 0, duration: 8, radius: 120 },
    { color: "#ef4444", delay: 1, duration: 10, radius: 140 },
    { color: "#a855f7", delay: 2, duration: 9, radius: 130 },
    { color: "#ec4899", delay: 0.5, duration: 11, radius: 150 },
    { color: "#06b6d4", delay: 1.5, duration: 7, radius: 110 },
    { color: "#f87171", delay: 2.5, duration: 12, radius: 145 },
    { color: "#3b82f6", delay: 3, duration: 9, radius: 125 },
    { color: "#a855f7", delay: 1.8, duration: 10, radius: 135 },
  ];

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden bg-black"
          variants={backgroundVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {/* Vignette overlay */}
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/60" />

          {/* Ambient light pulses */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)",
              filter: "blur(80px)",
            }}
            variants={ambientPulseVariants}
            animate="animate"
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)",
              filter: "blur(100px)",
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.25, 0.1],
            }}
            transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, delay: 1 }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(251,113,133,0.18) 0%, transparent 70%)",
              filter: "blur(120px)",
            }}
            animate={{
              scale: [0.9, 1.2, 0.9],
              opacity: [0.15, 0.3, 0.15],
            }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay: 2 }}
          />

          {/* Particle system */}
          <div className="absolute inset-0 flex items-center justify-center">
            {particles.map((particle, i) => {
              const angle = (i / particles.length) * Math.PI * 2;
              return (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full"
                  style={{
                    background: particle.color,
                    boxShadow: `0 0 8px ${particle.color}`,
                    filter: "blur(1px)",
                  }}
                  animate={{
                    x: [
                      0,
                      Math.cos(angle) * particle.radius,
                      Math.cos(angle + Math.PI) * particle.radius,
                      0,
                    ],
                    y: [
                      0,
                      Math.sin(angle) * particle.radius,
                      Math.sin(angle + Math.PI) * particle.radius,
                      0,
                    ],
                    opacity: [0.3, 0.8, 0.5, 0.3],
                  }}
                  transition={{
                    duration: particle.duration,
                    ease: "linear",
                    repeat: Infinity,
                    delay: particle.delay,
                  }}
                />
              );
            })}
          </div>

          {/* Logo container */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <motion.div variants={floatingVariants} animate="animate">
              {/* Rotating border gradient */}
              <motion.div
                className="relative rounded-full p-1"
                style={{
                  background:
                    "conic-gradient(from 0deg, #1e3a8a, #a855f7, #dc2626, #ec4899, #1e3a8a)",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 6, ease: "linear", repeat: Infinity }}
              >
                {/* Inner glow container */}
                <motion.div
                  className="relative rounded-full bg-black/80 backdrop-blur-md p-8"
                  variants={logoContainerVariants}
                  style={{
                    boxShadow:
                      "0 0 60px rgba(220, 38, 38, 0.4), 0 0 120px rgba(30, 58, 138, 0.3), inset 0 0 40px rgba(168, 85, 247, 0.2)",
                  }}
                >
                  {/* Logo glow aura */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "radial-gradient(circle, rgba(220,38,38,0.4) 0%, transparent 70%)",
                      filter: "blur(40px)",
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.4, 0.7, 0.4],
                    }}
                    transition={{
                      duration: 3,
                      ease: "easeInOut",
                      repeat: Infinity,
                    }}
                  />

                  {/* Logo image */}
                  <motion.img
                    src={logoImage}
                    alt="Prime Edge"
                    className="relative w-32 h-32 object-contain z-10"
                    variants={logoVariants}
                    animate="animate"
                    style={{
                      filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.6))",
                    }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Scanlines effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
            }}
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 2, ease: "linear", repeat: Infinity }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;