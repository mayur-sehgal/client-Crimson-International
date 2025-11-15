import React, { useState, useEffect } from 'react';
import { Store, Dumbbell, Target, User, Layers, Heart, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import img from "../assets/founder.jpg"
import img2 from "../assets/founder2.jpg"

// NOTE: Ensure your tailwind.config.js still contains the 'fadeInUp' 
// animation definition from the previous response for the animations to work.

const AboutPage = () => {
    // State to trigger the initial fade-in animation on the first render
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        // Changed main background to off-white/light-gray
        <section className="relative py-16 md:py-32 bg-gray-50 overflow-hidden">
            {/* Background Texture/Pattern Overlay (Now subtle light texture) */}
            <div className="absolute inset-0 opacity-10 bg-repeat [background-image:url(/path/to/subtle-light-pattern.svg)]"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header Section: Centered and Impactful */}
                <div className="text-center mb-16 animate-fadeInUp">
                    {/* Accent text is still red, main text is dark */}
                    <h2 className="text-lg text-red-600 font-extrabold tracking-widest uppercase">
                        Our Story, Our Vision
                    </h2>
                    <h3 className="mt-3 text-5xl font-extrabold text-gray-900 sm:text-6xl md:text-7xl">
                        The <span className="text-red-700">Crimson</span> International Difference
                    </h3>
                </div>

       {/* Section 3: Founder - (Adapted to Light Theme) */}
                    <div className={`
                        bg-white text-gray-900 p-6 sm:p-8 rounded-2xl shadow-2xl 
                        flex flex-col md:flex-row items-center justify-center 
                        border border-gray-200
                        hover:shadow-red-200/50 transition-all duration-500 ease-in-out
                        group w-full mx-auto animate-fadeInUp [animation-delay:0.6s]
                    `}>
                        <div className="
                            flex-shrink-0 mb-6 md:mb-0 md:mr-10 
                            transition-all duration-500 ease-in-out 
                            group-hover:scale-[1.02] 
                            transform
                        ">
                            {/* Image remains grayscale on hover for strong contrast */}
                            <img 
                                src={img} 
                                alt="Mr. Kamalpreet Singh" 
                                className="
                                    w-44 h-64 sm:w-56 sm:h-80 
                                    rounded-lg object-cover 
                                    border-4 border-red-600/80 
                                    shadow-2xl 
                                    group-hover:border-red-500
                                "
                            />
                        </div>

                        <div>
                            <p className="text-red-600 text-xl font-medium uppercase tracking-wider">A Message From</p>
                            <h4 className="text-5xl font-extrabold text-red-700 mt-1">Mr. Kamalpreet Singh</h4>
                            <p className="text-red-500 text-xl italic font-medium mt-2">Founder & Manager</p>
                            <p className="mt-6 max-w-xl text-gray-700 text-xl border-l-4 border-red-600/80 pl-6 py-2">
                                <span className="font-light italic">"Our success is built on providing solutions that truly help our customers achieve their fitness and sports goals.</span> We don't just sell equipment; we empower potential."
                            </p>
                        </div>
                    </div>
                <div className="space-y-20 mt-12">
                   {/* Section 1: Introduction and MSME Status (Light Cards) */}
<div class="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
    
    {/* 1. Text Block: Who We Are (Light Card) */}
    <div class="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-200 
                transform transition duration-500 hover:shadow-red-200/50 hover:scale-[1.01] 
                animate-fadeInUp flex flex-col justify-between">
        
        <div>
            <h4 class="text-3xl font-extrabold text-red-700 mb-4 border-b-2 border-red-100 pb-2">
                Who We Are 
            </h4>
            <p class="text-gray-700 leading-relaxed text-lg mb-6">
                Welcome to Crimson International, a trusted name in the retail trade industry specializing in sporting equipment and accessories. Founded and managed by <span class="text-red-600 font-bold">Mr. Kamalpreet Singh</span>, we operate as a registered MSME (Micro, Small and Medium Enterprise), guaranteeing dedication to quality and service.
            </p>
        </div>
        
        <div class="mt-4 flex items-start space-x-3 bg-red-50 p-4 rounded-lg">
            {/* Using a generic placeholder for CheckCircle */}
            <svg class="flex-shrink-0 w-6 h-6 text-red-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <p class="text-gray-800 font-semibold leading-snug">
                Our core activities are focused purely on the retail trade of sporting goods through specialized stores, serving athletes, schools, fitness centers, and individual enthusiasts alike.
            </p>
        </div>
    </div>
    
    {/* 2. Quote/Image Block (Red Card) */}
    <div class="relative p-6 sm:p-8 bg-red-700 rounded-2xl text-white shadow-2xl 
                animate-fadeInUp [animation-delay:0.2s] group overflow-hidden 
                transform transition duration-500 hover:scale-[1.01] hover:shadow-red-500/50">
        
        {/* Background Overlay/Icon - Hidden on extra-small screens */}
        <svg class="hidden sm:block absolute top-0 right-0 w-40 h-40 text-red-500 opacity-20 group-hover:opacity-30 transition-opacity duration-500 -mt-8 mr-[-20px] transform rotate-12 z-0" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.99 1.99L20 6v12l-8.01 4L4 18V6l7.99-4zM12 4.15L5.33 7.5L12 10.85 18.67 7.5 12 4.15zm0 17.7L5.33 18V7.5l6.67 3.35 6.67-3.35V18l-6.67 3.85z"/>
        </svg>

        {/* Content Container (Flex for layout control) */}
        <div class="flex flex-col md:flex-row md:items-start relative z-10">

            {/* Image Block */}
            <div class="flex-shrink-0 mb-6 md:mb-0 md:mr-8 lg:mr-10
                        transition-all duration-500 ease-in-out 
                        group-hover:scale-[1.03] transform">
                <img 
                    src={img2} 
                    alt="Mr. Kamalpreet Singh" 
                    class="
                        w-44 h-60 sm:w-56 sm:h-72 
                        rounded-lg object-cover 
                        border-4 border-white/70 
                        shadow-xl 
                        group-hover:border-white
                        mx-auto md:mx-0
                    "
                />
            </div>

            {/* Quote Block */}
            <div class="border-l-4 border-white pl-4 relative flex-grow">
                <p class="text-2xl sm:text-3xl font-extrabold italic leading-snug">
                    "Excluding motor vehicles and motorcycles, we are purely dedicated to the world of sports retail."
                </p>
                <p class="mt-4 text-red-300 font-medium text-lg">
                    — Crimson International Business Scope
                </p>
            </div>
        </div>
    </div>
</div>
                    {/* Section 2: Mission and Values (White Card Grid) */}
                    <div className="bg-white p-10 rounded-2xl shadow-2xl animate-fadeInUp [animation-delay:0.4s]">
                        <h4 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">
                            Mission & Core Values
                        </h4>
                        <div className="grid sm:grid-cols-3 gap-8">
                            {/* Value Card 1 */}
                            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 hover:border-red-500 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 text-center">
                                <Heart className="w-10 h-10 text-red-600 mx-auto mb-4 p-1 bg-red-100 rounded-full" />
                                <p className="font-bold text-xl text-gray-800 mb-1">Active Lifestyle</p>
                                <p className="text-sm text-gray-500">Promoting health through reliable, performance-oriented products and exceptional customer support.</p>
                            </div>
                            {/* Value Card 2 */}
                            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 hover:border-red-500 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 text-center">
                                <User className="w-10 h-10 text-red-600 mx-auto mb-4 p-1 bg-red-100 rounded-full" />
                                <p className="font-bold text-xl text-gray-800 mb-1">Integrity & Trust</p>
                                <p className="text-sm text-gray-500">Committed to quality assurance and transparent relationships with clients and suppliers globally.</p>
                            </div>
                            {/* Value Card 3 */}
                            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 hover:border-red-500 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 text-center">
                                <Target className="w-10 h-10 text-red-600 mx-auto mb-4 p-1 bg-red-100 rounded-full" />
                                <p className="font-bold text-xl text-gray-800 mb-1">Innovation & Growth</p>
                                <p className="text-sm text-gray-500">Continuously exploring new trends and sustainable business practices to lead the industry forward.</p>
                            </div>
                        </div>
                    </div>
                    
             
                </div>
            </div>
        </section>
    );
};

export default AboutPage;