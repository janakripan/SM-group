import React, { Suspense } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import HeroSection from './components/HeroSection';

// Lazy loaded below-the-fold sections
const AboutSection = React.lazy(() => import('./components/AboutSection'));
const GallerySection = React.lazy(() => import('./components/ProductsSection'));
const CoreValuesSection = React.lazy(() => import('./components/CoreValuesSection'));
const PortfolioSection = React.lazy(() => import('./components/PortfolioSection'));
const TeamSection = React.lazy(() => import('./components/TeamSection'));
const TestimonialsSection = React.lazy(() => import('./components/TestimonialsSection'));
const ContactSection = React.lazy(() => import('./components/ContactSection'));

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Above the fold (eagerly loaded) */}
        <HeroSection />

        {/* Below the fold (lazy loaded) */}
        <Suspense fallback={<div className="h-32 flex items-center justify-center opacity-50">Loading section...</div>}>
          <AboutSection />
          <GallerySection />
          <CoreValuesSection />
          <TeamSection />
          <PortfolioSection />
          <TestimonialsSection />
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}