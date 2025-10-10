
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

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
      title: 'Office Design & Planning',
      description: 'Complete workspace design solutions tailored to your business needs and brand identity.',
      features: ['Space Planning', '3D Visualization', 'Brand Integration', 'Workflow Optimization'],
      price: 'Starting at $2,500'
    },
    {
      icon: 'ri-hammer-line',
      title: 'Custom Furniture Manufacturing',
      description: 'Bespoke furniture pieces crafted to your exact specifications using premium materials.',
      features: ['Custom Dimensions', 'Material Selection', 'Color Matching', 'Quality Guarantee'],
      price: 'Starting at $1,800'
    },
    {
      icon: 'ri-truck-line',
      title: 'Professional Installation',
      description: 'Expert installation and setup services ensuring perfect placement and functionality.',
      features: ['White Glove Service', 'Assembly & Setup', 'Quality Check', 'Cleanup Service'],
      price: 'Starting at $500'
    },
    {
      icon: 'ri-tools-line',
      title: 'Maintenance & Support',
      description: 'Comprehensive maintenance programs to keep your furniture in pristine condition.',
      features: ['Regular Inspections', 'Repair Services', 'Warranty Coverage', '24/7 Support'],
      price: 'Starting at $200/month'
    },
    {
      icon: 'ri-refresh-line',
      title: 'Workspace Renovation',
      description: 'Complete office makeovers that transform your existing space into a modern workplace.',
      features: ['Full Renovation', 'Project Management', 'Minimal Disruption', 'Timeline Guarantee'],
      price: 'Starting at $15,000'
    },
    {
      icon: 'ri-user-settings-line',
      title: 'Consultation Services',
      description: 'Expert advice and guidance to help you make the best decisions for your workspace.',
      features: ['Needs Assessment', 'Budget Planning', 'ROI Analysis', 'Implementation Strategy'],
      price: 'Free Initial Consultation'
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
              whileHover={{ 
                y: -8,
                boxShadow: "0 20px 40px rgba(34, 90, 150, 0.15)"
              }}
              className="group bg-white/80 backdrop-blur-sm border border-[#e5e5e5] hover:border-[#225a96]/30 rounded-2xl p-8 transition-all duration-500 relative overflow-hidden hover:bg-white/90"
            >
              {/* Hover Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#225a96]/5 via-transparent to-[#d02b37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Icon */}
              <motion.div
                className="relative w-16 h-16 bg-[#d02b37] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <i className={`${service.icon} text-white text-2xl`} />
              </motion.div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-xl font-bold text-[#225a96] mb-4 group-hover:text-[#d02b37] transition-colors duration-300" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                  {service.title}
                </h3>
                <p className="text-[#1a4670] mb-6 leading-relaxed" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                  {service.description}
                </p>

                {/* Features List */}
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isVisible ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.6, delay: (index * 0.1) + (featureIndex * 0.05) }}
                      className="flex items-center gap-3 text-[#1a4670] hover:text-[#225a96] transition-colors duration-300"
                      style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
                    >
                      <div className="w-2 h-2 bg-[#d02b37] rounded-full flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Price */}
                <div className="text-center pt-4 border-t border-[#e5e5e5]">
                  <span className="text-[#d02b37] font-bold text-lg" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                    {service.price}
                  </span>
                </div>
              </div>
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

            <motion.button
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
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
