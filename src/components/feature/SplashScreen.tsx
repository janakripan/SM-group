import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
    }, 5800);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  // 🌈 Dynamic background animation
   const backgroundVariants = {
    initial: {
      background:
        "radial-gradient(circle at 20% 50%, #1e3a8a 0%, #1e40af 25%, #dc2626 50%, #ef4444 75%, #ffffff 100%)",
    },
    animate: {
      background: [
        "radial-gradient(circle at 20% 50%, #1e3a8a 0%, #1e40af 25%, #dc2626 50%, #ef4444 75%, #ffffff 100%)",
        "radial-gradient(circle at 80% 20%, #1d4ed8 0%, #2563eb 25%, #b91c1c 50%, #dc2626 75%, #f3f4f6 100%)",
        "radial-gradient(circle at 50% 80%, #1e40af 0%, #3b82f6 25%, #991b1b 50%, #ef4444 75%, #e5e7eb 100%)",
        "radial-gradient(circle at 70% 30%, #1e3a8a 0%, #1e40af 25%, #dc2626 50%, #ef4444 75%, #ffffff 100%)",
      ],
      transition: {
        duration: 8,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
  };
  // Container animation
  const containerVariants = {
    initial: { opacity: 0, scale: 0.3, rotateY: 180 },
    animate: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 1.5,
        staggerChildren: 0.3,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  // Logo container animation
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
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  // Logo animation
  const logoVariants = {
    initial: { scale: 0.5, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        delay: 0.5,
        type: "spring",
        stiffness: 150,
        damping: 10,
      },
    },
  };

  // Floating effect
  const hoverVariants = {
    animate: {
      y: [-8, 8, -8],
      rotate: [0, 2, -2, 0],
      transition: { duration: 4, ease: "easeInOut", repeat: Infinity },
    },
  };

  // Image fade-in
  const imageVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { duration: 3, ease: "easeInOut" },
    },
  };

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
          {/* <motion.img
            variants={imageVariants}
            src={hexaImage}
            alt="Hexa Splash Background"
            className="object-cover object-center h-screen w-screen"
          /> */}

          {/* Optional logo in the center */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <motion.div
              className="rounded-full p-4 bg-white/50 backdrop-blur-md"
              variants={logoContainerVariants}
            >
              <motion.img
                src="/public/favicon.png"
                alt="HEXA Logo"
                className="w-32 h-32 object-contain"
                variants={logoVariants}
                animate="animate"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
