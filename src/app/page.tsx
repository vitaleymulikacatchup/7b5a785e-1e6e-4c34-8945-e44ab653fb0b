'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Star, ArrowRight, ExternalLink, Mail, MessageCircle, Linkedin } from 'lucide-react';

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Sargas</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
                  <span>Services</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              <a href="#portfolio" className="text-gray-700 hover:text-blue-600 transition-colors">Portfolio</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
              <a href="#contacts" className="text-gray-700 hover:text-blue-600 transition-colors">Contacts</a>
            </nav>

            {/* Clutch Rating & CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-900 text-white px-3 py-2 rounded-lg">
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white">C</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center space-x-1">
                    <span className="text-sm font-semibold">4.9</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-red-500 text-red-500" />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-gray-300">Based on 6 Clutch reviews</span>
                </div>
              </div>
              <button className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                Book a Call
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-4">
              <div className="space-y-2">
                <div className="font-semibold text-gray-900">Menu</div>
                <div className="space-y-2 text-sm">
                  <a href="#case-studies" className="block text-gray-600 hover:text-blue-600">Case Studies</a>
                  <a href="#blog" className="block text-gray-600 hover:text-blue-600">Blog</a>
                  <a href="#contacts" className="block text-gray-600 hover:text-blue-600">Contacts</a>
                  <a href="#about" className="block text-gray-600 hover:text-blue-600">About Us</a>
                  <a href="#faq" className="block text-gray-600 hover:text-blue-600">FAQ</a>
                </div>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-gray-900">Services</div>
                <div className="space-y-2 text-sm">
                  <a href="#web-dev" className="block text-gray-600 hover:text-blue-600">Web Development</a>
                  <a href="#mobile-dev" className="block text-gray-600 hover:text-blue-600">Mobile Development</a>
                  <a href="#support" className="block text-gray-600 hover:text-blue-600">Support and Maintenance</a>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600 mb-2">Feel free to drop us a note:</div>
                <div className="text-blue-600 font-medium">contact@sargas.io</div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Cookie Banner */}
      {showCookieBanner && (
        <div className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-md z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-6">
          <button 
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            onClick={() => setShowCookieBanner(false)}
          >
            <X className="w-5 h-5" />
          </button>
          <h3 className="font-semibold text-gray-900 mb-3">This site uses cookies</h3>
          <p className="text-sm text-gray-600 mb-4">
            We and selected third parties use cookies (or similar technologies) for technical purposes, to enhance and analyze site usage, to support our marketing efforts, and for other purposes described below.
          </p>
          <p className="text-sm text-gray-600 mb-6">
            By clicking "Accept all", you agree to the storing of cookies on your device for these purposes.
          </p>
          <div className="flex space-x-3">
            <button 
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={() => setShowCookieBanner(false)}
            >
              Deny
            </button>
            <button 
              className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              onClick={() => setShowCookieBanner(false)}
            >
              Accept all
            </button>
          </div>
        </div>
      )}
    </>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-blue-600">AI-powered</span><br />
                <span className="text-gray-900">web and mobile</span><br />
                <span className="text-blue-600">in 12 weeks</span>
              </h1>
              <div className="flex items-center space-x-2 text-gray-600">
                <span>Powered by</span>
                <div className="flex items-center space-x-1">
                  <div className="w-6 h-6 bg-red-500 rounded-full"></div>
                  <div className="w-6 h-6 bg-red-400 rounded-full -ml-2"></div>
                  <div className="w-6 h-6 bg-pink-400 rounded-full -ml-2"></div>
                  <span className="font-semibold ml-2">n8n</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Start Discovery
              </button>
              <button className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium flex items-center space-x-2">
                <ExternalLink className="w-5 h-5" />
                <span>Portfolio Showcase</span>
              </button>
            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-blue-600" />
                </div>
                <span>Telegram</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-green-600" />
                </div>
                <span>WhatsApp</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-80 h-80 relative">
              <img 
                src="/images/hero-3d-object.png" 
                alt="3D Abstract Object" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Stats Section Component
const StatsSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">92%</div>
            <div className="text-gray-600 text-sm">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">50+</div>
            <div className="text-gray-600 text-sm">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">30k+</div>
            <div className="text-gray-600 text-sm">Lines of Code</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">100%</div>
            <div className="text-gray-600 text-sm">On-Time Delivery</div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Technology Stack Component
const TechStackSection = () => {
  const technologies = [
    { name: 'mysql', color: 'text-blue-600' },
    { name: 'mongodb', color: 'text-green-600' },
    { name: 'nginx', color: 'text-green-700' },
    { name: 'redis', color: 'text-red-600' },
    { name: 'typescript', color: 'text-blue-500' },
    { name: 'javascript', color: 'text-yellow-500' }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm text-gray-500 mb-4">We use only modern</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {technologies.map((tech, index) => (
              <div key={index} className={`flex items-center space-x-2 ${tech.color} font-medium`}>
                <span className="text-lg">#</span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Services Section Component
const ServicesSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Explore our services</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Web Development */}
          <div className="text-center">
            <div className="mb-8">
              <img 
                src="/images/web-development-illustration.png" 
                alt="Web Development" 
                className="w-64 h-64 mx-auto object-contain"
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Web Development</h3>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-md mx-auto">
              Custom web applications built with modern technologies and best practices for optimal performance and user experience.
            </p>
          </div>

          {/* Mobile Development */}
          <div className="text-center">
            <div className="mb-8">
              <div className="w-64 h-64 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-400">MOBILE DEVELOPMENT</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Mobile Development</h3>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-md mx-auto">
              Native and cross-platform mobile applications that deliver exceptional user experiences across all devices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// CTA Section Component
const CTASection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white rounded-2xl p-12 shadow-sm">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Get the same high-quality service for a smaller task
          </h2>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

// Case Studies Section Component
const CaseStudiesSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Case Studies</h2>
          <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-2">
            <span>View All</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Dios</h3>
              <p className="text-blue-100 mb-6">
                A comprehensive digital platform that revolutionizes the way businesses manage their operations with AI-powered insights and automation.
              </p>
              <div className="flex items-center space-x-6 text-sm">
                <div>
                  <div className="text-2xl font-bold">$2,300</div>
                  <div className="text-blue-200">Revenue Growth</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">150%</div>
                  <div className="text-blue-200">User Engagement</div>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 w-full max-w-sm">
                <img 
                  src="/images/dios-case-study.png" 
                  alt="Dios Case Study" 
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials Section Component
const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Testimonials</h2>
          <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-2">
            <span>View All</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        <div className="text-center text-gray-500">
          <p>Client testimonials coming soon...</p>
        </div>
      </div>
    </section>
  );
};

// Team Section Component
const TeamSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Sargas Team</h2>
          <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-2">
            <span>Meet the Team</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        <div className="text-center text-gray-500">
          <p>Team information coming soon...</p>
        </div>
      </div>
    </section>
  );
};

// Contact Section Component
const ContactSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          How can we help? Let's talk
        </h2>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
          Get in Touch
        </button>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Sargas</span>
            </div>
            <p className="text-gray-600 mb-4">
              AI-powered web and mobile development solutions delivered in 12 weeks.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Services</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Mobile Development</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Support & Maintenance</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Contacts</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-600 text-sm mb-4 md:mb-0">
            © 2024 Sargas. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-gray-600">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Page Component
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <StatsSection />
      <TechStackSection />
      <ServicesSection />
      <CTASection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </div>
  );
}