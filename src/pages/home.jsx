import React, { useState, useEffect } from 'react';
import { Store, Dumbbell, Target, User, Package, Menu, X, ArrowRight, Layers, Heart, Mail, Phone, MapPin, CheckCircle, Zap, Shield, TrendingUp } from 'lucide-react';
import cat1 from "./../assets/cat1.jpg"
import cat2 from "./../assets/cat2.jpg"
import cat3 from "./../assets/cat3.jpg"
import main from "./../assets/main.jpg"
import AboutPage from './about';
import ContactPage from './contact';

// Utility function (you'd need to define this somewhere globally or locally)
const navigate = (page, setter) => setter(page);

export const FeatureCards = [
 {
  icon: Dumbbell,
  title: 'High-Quality Equipment',
  description: 'We stock a wide variety of sports gear, fitness equipment, and training accessories from trusted brands.',
  color: 'text-red-700', // Darker red for light background
  bg: 'bg-red-100',
 },
 {
  icon: Target,
  title: 'Mission-Driven',
  description: 'Committed to promoting an active, healthy lifestyle through performance-oriented, reliable, and affordable products.',
  color: 'text-orange-700',
  bg: 'bg-orange-100',
 },
 {
  icon: Store,
  title: 'Registered MSME',
  description: 'A dedicated Micro, Small and Medium Enterprise focused on integrity, quality assurance, and customer satisfaction.',
  color: 'text-amber-700',
  bg: 'bg-amber-100',
 },
];

const HomePage = ({ setCurrentPage }) => (
 <>
 {/* 1. Hero Section (Light Background, Red Gradient Overlay) */}
<section id="home" className="relative h-[70vh] md:h-[80vh] flex items-center bg-gray-50 overflow-hidden">
 
 {/* IMPROVED Background Image with Opacity and Filter */}
 <div
  className="absolute inset-0 z-0 bg-cover bg-center" // Increased opacity for a stronger visual
  style={{
  backgroundImage: `url(${main})`, 
  }}
 >
  {/* NEW: Inner Dark Overlay for subtle mood and better text contrast at the top */}
 </div>
 
 

 {/* Content remains the same, ensuring it's above the overlays */}
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20 text-gray-900 animate-fadeInUp">
  <h1 className="text-white text-5xl sm:text-7xl lg:text-8xl font-black leading-snug tracking-tighter">
  Power Your <br className="hidden lg:inline"/>
  <span className="text-red-700 transition-colors duration-300 hover:text-red-600">Potential</span>.
  </h1>
  <p className="text-white mt-6 text-xl sm:text-2xl max-w-3xl font-light text-gray-700 font-black">
  High-quality sporting equipment and accessories delivered by a dedicated MSME. Your performance starts here.
  </p>
  <button
  onClick={() => navigate('products', setCurrentPage)}
  className="mt-10 px-10 py-4 bg-red-600 text-white font-bold rounded-xl shadow-2xl shadow-red-500/30 hover:bg-red-700 transition duration-500 transform hover:scale-[1.03] flex items-center text-xl uppercase tracking-wider"
  >
  Explore Our Gear
  <ArrowRight className="w-6 h-6 ml-3" />
  </button>
 </div>
</section>
  <AboutPage/>

  {/* 2. Feature/Value Proposition Section (Clean, White Cards) */}
  <section className="py-20 bg-white">
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeInUp [animation-delay:0.2s]">
    <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-16">Why Choose Crimson International?</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
     {FeatureCards.map((card, index) => (
      <div 
       key={index} 
       className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:border-red-400/50 transition duration-500 transform hover:scale-[1.02] cursor-pointer"
      >
       <div className={`flex items-center justify-center w-14 h-14 rounded-full ${card.bg} mb-5 ${card.color} border border-red-200`}>
        <card.icon className="w-7 h-7" />
       </div>
       <h3 className="text-2xl font-bold text-gray-900 mb-3">{card.title}</h3>
       <p className="text-gray-600">{card.description}</p>
      </div>
     ))}
    </div>
   </div>
  </section>
  
  {/* 3. NEW SECTION: Product/Category Preview Grid */}
  <section className="py-20 bg-gray-50">
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeInUp [animation-delay:0.4s]">
    <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-16">Explore Our Core Categories</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
     {/* Category 1 */}
     <div className="group relative overflow-hidden rounded-xl shadow-xl cursor-pointer hover:shadow-red-200/50 transition duration-500">
      <img 
       src={cat1}
       alt="Fitness Equipment" 
       className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-105"
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-500 flex items-end">
       <h3 className="text-white text-3xl font-bold p-6 border-b-4 border-red-500">Fitness Gear</h3>
      </div>
     </div>
     {/* Category 2 */}
     <div className="group relative overflow-hidden rounded-xl shadow-xl cursor-pointer hover:shadow-red-200/50 transition duration-500">
      <img 
       src={cat2}
       alt="Team Sports" 
       className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-500 flex items-end">
       <h3 className="text-white text-3xl font-bold p-6 border-b-4 border-red-500">Team Sports</h3>
      </div>
     </div>
     {/* Category 3 */}
     <div className="group relative overflow-hidden rounded-xl shadow-xl cursor-pointer hover:shadow-red-200/50 transition duration-500">
      <img 
       src={cat3}
       alt="Outdoor Adventure" 
       className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-500 flex items-end">
       <h3 className="text-white text-3xl font-bold p-6 border-b-4 border-red-500">Accessories</h3>
      </div>
     </div>
    </div>
   </div>
  </section>
    
    {/* 4. NEW SECTION: Unique Selling Proposition (USP) Grid */}
    <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeInUp [animation-delay:0.6s]">
            <div className="text-center mb-12">
                <h4 className="text-lg text-red-600 font-semibold uppercase tracking-widest">Our Promise</h4>
                <h2 className="text-4xl font-extrabold text-gray-900 mt-2">Driven by Excellence and Trust</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* USP 1 */}
                <div className="p-6 bg-gray-50 rounded-xl shadow-lg border-b-4 border-red-600/70 text-center transition duration-300 hover:shadow-red-100/70 hover:shadow-2xl">
                    <Zap className="w-10 h-10 text-red-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Dispatch</h3>
                    <p className="text-gray-600 text-sm">Efficient inventory management ensures quick order processing and shipping.</p>
                </div>
                {/* USP 2 */}
                <div className="p-6 bg-gray-50 rounded-xl shadow-lg border-b-4 border-red-600/70 text-center transition duration-300 hover:shadow-red-100/70 hover:shadow-2xl">
                    <Shield className="w-10 h-10 text-red-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Verified Quality</h3>
                    <p className="text-gray-600 text-sm">Every product meets strict MSME quality assurance standards.</p>
                </div>
                {/* USP 3 */}
                <div className="p-6 bg-gray-50 rounded-xl shadow-lg border-b-4 border-red-600/70 text-center transition duration-300 hover:shadow-red-100/70 hover:shadow-2xl">
                    <Target className="w-10 h-10 text-red-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Customer Focus</h3>
                    <p className="text-gray-600 text-sm">Dedicated support team ready to assist with product selection and queries.</p>
                </div>
                {/* USP 4 */}
                <div className="p-6 bg-gray-50 rounded-xl shadow-lg border-b-4 border-red-600/70 text-center transition duration-300 hover:shadow-red-100/70 hover:shadow-2xl">
                    <TrendingUp className="w-10 h-10 text-red-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Competitive Pricing</h3>
                    <p className="text-gray-600 text-sm">Best value for high-performance gear, supporting your goals affordably.</p>
                </div>
            </div>
        </div>
    </section>

  
    <ContactPage/>

  {/* 5. CTA Banner (Kept strong and prominent in red) */}
  <section className="bg-red-700 py-16">
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fadeInUp [animation-delay:0.8s]">
    <h2 className="text-4xl font-extrabold text-white">Ready to Elevate Your Game?</h2>
    <p className="mt-3 text-xl font-light text-red-200 max-w-3xl mx-auto">
     Visit our product page or contact our team for specialized consultation.
    </p>
    <div className="mt-8 flex justify-center space-x-4">
     <button
      onClick={() => navigate('products', setCurrentPage)}
      className="px-8 py-3 bg-white text-red-700 font-bold rounded-lg shadow-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105 uppercase tracking-wider"
     >
      Shop Now
     </button>
     <button
      onClick={() => {window.open("https://wa.me/+919876543210")}}
      className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg shadow-lg hover:bg-white/10 transition duration-300 transform hover:scale-105 uppercase tracking-wider"
     >
      Whatsapp Us
     </button>
    </div>
   </div>
  </section>
 </>
);

export default HomePage;