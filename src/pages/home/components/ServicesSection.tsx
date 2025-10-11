
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import ServiceCard from './ServiceCard';

export default function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Guard against environments where IntersectionObserver is not available
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById('services');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const services = [
    {
      icon: 'ri-pencil-ruler-2-line',
      title: 'Custom Railings',
      description: 'Beautifully designed railings that add elegance and safety to staircases, balconies, and terraces.',
      
    },
    {
      icon: 'ri-door-open-line',
      title: 'Gates & Entrances',
      description: 'Stylish and durable gates crafted to enhance security and create a grand first impression.',
     
    },
    {
      icon: 'ri-split-cells-vertical',
      title: 'Fences & Boundaries',
      description: 'Decorative fencing solutions that combine aesthetics with functionality to define your outdoor spaces.',
     
    },
    {
      icon: 'ri-building-line',
      title: 'Wall Panels & Partitions',
      description: 'Artistic metal wall panels that elevate interiors with a touch of sophistication and texture.',
      
    },
    {
      icon: 'ri-tools-line',
      title: 'Custom Metal Furniture ',
      description: 'Unique, handcrafted metal furniture pieces that bring personalized elegance to any room.',
     
    },
    {
      icon: 'ri-paint-line',
      title: 'Artistic Metal Accents',
      description: 'Decorative details and finishes that transform ordinary metal into lasting works of art.',
      // features: ['Needs Assessment', 'Budget Planning', 'ROI Analysis', 'Implementation Strategy'],
      // price: 'Free Initial Consultation'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-[#f5f5f5] via-[#ffffff] to-[#e5e5e5] relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-[#225a96]/10 to-[#d02b37]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-[#d02b37]/8 to-[#225a96]/10 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#225a96]/5 via-transparent to-transparent rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            className="text-[#d02b37] text-sm uppercase tracking-wider font-medium mb-4 block"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            Our Services
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 text-[#225a96]"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            Complete Solutions
          </motion.h2>
          <motion.p
            className="text-lg text-[#1a4670] max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            From initial concept to final installation, we provide comprehensive services to transform your workspace into an environment that inspires success.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              
              className="group bg-transparent  rounded-2xl p-8  overflow-hidden "
            >
             
              <ServiceCard item={service} />
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center bg-white/80 backdrop-blur-sm border border-[#e5e5e5] rounded-3xl p-12"
        >
          <motion.h3
            className="text-3xl md:text-4xl font-bold text-[#225a96] mb-6"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            Ready to Transform Your Workspace?
          </motion.h3>
          <motion.p
            className="text-lg text-[#1a4670] mb-8 max-w-2xl mx-auto"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            Let our experts help you create the perfect office environment that enhances productivity and reflects your company's values.
          </motion.p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 15px 30px rgba(208, 43, 55, 0.3)"
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="relative overflow-hidden bg-gradient-to-r from-[#d02b37] to-[#ff6b7a] hover:from-[#ff6b7a] hover:to-[#d02b37] text-white px-8 py-4 rounded-2xl font-bold transition-all duration-500 flex items-center space-x-3 shadow-lg whitespace-nowrap"
              style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-500"
              />
              <motion.i 
                className="ri-phone-line relative z-10"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="relative z-10">Get Free Consultation</span>
            </motion.button>

            {/* <motion.button
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(34, 90, 150, 0.1)"
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const element = document.getElementById('portfolio');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-8 py-4 border-2 border-[#225a96] text-[#225a96] hover:text-[#1a4670] rounded-2xl font-bold transition-all duration-300 flex items-center space-x-3 whitespace-nowrap"
              style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
            >
              <i className="ri-gallery-line" />
              <span>View Our Work</span>
            </motion.button> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
