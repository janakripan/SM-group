import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import Counter from "../../../components/base/Counter";

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("about");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const stats = [
    { number: "40+", label: "Years of Excellence Since 1983", icon: "ri-time-line" },
    { number: "11", label: "Supermarkets Across UAE", icon: "ri-store-2-line" },
    { number: "16", label: "Grocery Stores Community Focused", icon: "ri-shopping-basket-line" },
    { number: "9", label: "Restaurants Dining Excellence", icon: "ri-restaurant-line" },
  ];

 

  return (
    <section
      id="about"
      className="relative py-20 overflow-hidden bg-gradient-to-br from-[#f5f5f5] via-[#ffffff] to-[#e5e5e5]"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-br from-[#225a96]/10 to-[#d02b37]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-tr from-[#d02b37]/8 to-[#225a96]/10 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-[#225a96]/5 via-transparent to-transparent rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#225a96]/10 to-[#d02b37]/10 rounded-full mb-6 backdrop-blur-sm border border-[#225a96]/20"
          >
            <i className="ri-information-line text-lg text-[#d02b37] mr-2" />
            <span
              className="text-[#225a96] font-semibold text-sm tracking-wider uppercase"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              About Us
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-3xl md:text-5xl font-bold text-[#225a96] mb-6 leading-tight"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            Four Decades of
            <span className="block bg-gradient-to-r from-[#d02b37] to-[#ff6b7a] bg-clip-text text-transparent">
              Excellence
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-base md:text-lg text-[#1a4670] max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            Building a legacy of quality, innovation, and customer satisfaction across the UAE.
          </motion.p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
                className="text-xl md:text-2xl font-bold text-[#225a96] leading-tight"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                Where Innovation Meets Elegance
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="text-sm text-[#1a4670] leading-relaxed"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="text-sm text-[#1a4670] leading-relaxed"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus laudantium vel praesentium veritatis deserunt voluptatum quasi iste quas quia id dicta voluptatem dolorum aliquid, numquam quos consequuntur in. Quo, qui. Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium odio ducimus voluptatum saepe rem debitis quasi fugit ipsa eaque, obcaecati aut repellendus labore unde non. Maiores iusto nam reprehenderit voluptas.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="text-sm text-[#1a4670] leading-relaxed"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat praesentium ex animi accusamus recusandae consequuntur consequatur eius eum amet, itaque odio nam delectus deleniti a expedita eos blanditiis in facere!
              </motion.p>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 1 }}
            className="relative"
          >
            <div className="relative h-[500px] grid grid-cols-2 grid-rows-2 gap-4">
              <div className="relative overflow-hidden rounded-2xl shadow-xl group col-span-1 row-span-2">
                <img
                  src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=1000"
                  alt="Supermarket Aisle"
                  className="w-full h-full object-cover transition-all duration-200  group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="relative overflow-hidden rounded-2xl shadow-xl group col-span-1 row-span-1">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000"
                  alt="Fresh Produce"
                  className="w-full h-full object-cover transition-all duration-200  group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="relative overflow-hidden rounded-2xl shadow-xl group col-span-1 row-span-1">
                <img
                  src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&q=80&w=1000"
                  alt="Grocery Store"
                  className="w-full h-full object-cover transition-all duration-200  group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Floating Elements */}
              <motion.div
                className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-xl"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 1.5 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <i className="ri-award-line text-xl text-[#d02b37] mb-1 block" />
                <div
                  className="text-lg font-bold text-[#225a96]"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  40+
                </div>
                <div
                  className="text-xs text-[#1a4670] font-medium"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  Years
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-xl"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 1.7 }}
                whileHover={{ scale: 1.1, rotate: -5 }}
              >
                <i className="ri-user-star-line text-xl text-[#d02b37] mb-1 block" />
                <div
                  className="text-lg font-bold text-[#225a96]"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  50+
                </div>
                <div
                  className="text-xs text-[#1a4670] font-medium"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  Clients
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => {
            const { ref, inView } = useInView({
              triggerOnce: true,
              threshold: 0.3,
            });

            return (
              <motion.div
                key={index}
                ref={ref}
                initial={{ opacity: 0, scale: 0.7, y: 40 }}
                animate={isVisible ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 2.2 + index * 0.2 }}
                whileHover={{
                  scale: 1.08,
                }}
                className="text-center p-6 rounded-2xl    transition-all duration-500 group cursor-pointer"
              >
                <motion.i
                  className={`${stat.icon} text-4xl text-[#d02b37] mb-4 block`}
                  whileHover={{ scale: 1.3 }}
                  transition={{ duration: 0.7 }}
                />
                <motion.div
                  className="text-2xl md:text-3xl font-bold text-[#225a96] mb-3"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                  whileHover={{ scale: 1.15 }}
                >
                  {/* Only render Counter when the card is in view */}
                  {inView&&<Counter
                    target={stat.number}
                    duration={2500}
                    delay={800 + index * 200} // <-- delay counter start
                  />}
                </motion.div>
                <div
                  className="text-[#1a4670] font-medium uppercase tracking-wider text-xs group-hover:text-[#225a96] transition-colors duration-300"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
