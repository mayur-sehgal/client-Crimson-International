import React, { useState } from 'react';
import { Store, Dumbbell, Target, Package, ArrowRight, Filter, ChevronDown, ShoppingBag } from 'lucide-react';
import img1 from "./../assets/1.png"
import img2 from "./../assets/2.png"
import img3 from "./../assets/3.png"
import img4 from "./../assets/4.png"
import img5 from "./../assets/5.png"
import img6 from "./../assets/6.png"
import img7 from "./../assets/7.png"
import img8 from "./../assets/8.png"


const MOCK_PRODUCTS = [
 { id: 1, name: 'Premium Yoga Mat', category: 'Fitness', price: '₹1,299', description: 'Non-slip, extra thick padding for comfort and stability.', image: img1},
 { id: 2, name: 'Adjustable Dumbbell Set', category: 'Training Gear', price: '₹4,999', description: 'Space-saving design, adjustable from 5kg to 25kg.', image: img2},
 { id: 3, name: 'Official League Football', category: 'Team Sports', price: '₹1,500', description: 'Durable synthetic leather, perfect for match play.', image: img3},
 { id: 4, name: 'All-Terrain Hiking Backpack', category: 'Outdoor', price: '₹3,450', description: '50L capacity, water-resistant and ergonomic support.', image: img4},
 { id: 5, name: 'Speed Jump Rope', category: 'Training Gear', price: '₹499', description: 'Adjustable cable for high-intensity cardio workouts.', image: img5},
 { id: 6, name: 'Digital Scoreboard', category: 'Accessories', price: '₹8,700', description: 'Remote-controlled LED display for indoor sports.', image: img6},
 { id: 7, name: 'Advanced Running Shoes', category: 'Fitness', price: '₹5,999', description: 'Max cushioning with responsive energy return.', image: img7},
 { id: 8, name: 'Goalkeeper Gloves', category: 'Team Sports', price: '₹2,100', description: 'Professional grip and wrist support.', image: img8},
];

const ALL_CATEGORIES = ['All', ...new Set(MOCK_PRODUCTS.map(p => p.category))];

const ProductsPage = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProducts = MOCK_PRODUCTS.filter(product => 
        selectedCategory === 'All' || product.category === selectedCategory
    );

    return (
       <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             
                {/* Header with Animation */}
             <div className="text-center mb-16 animate-fadeInUp">
                <h2 className="text-lg text-red-700 font-extrabold tracking-widest uppercase">Our Retail Focus</h2>
                <p className="mt-2 text-5xl font-extrabold text-gray-900 sm:text-6xl">
                   Explore Our <span className="text-red-600">Premium Gear</span>
                </p>
                <p className="mt-4 max-w-4xl mx-auto text-xl text-gray-600">
                   From individual fitness essentials to professional team equipment, our inventory is curated for quality and performance.
                </p>
             </div>

                {/* Filtering/Category Navigation */}
                <div className="flex flex-wrap justify-center gap-3 mb-12 p-4 bg-white rounded-xl shadow-lg animate-fadeInUp [animation-delay:0.2s]">
                    <Filter className="w-5 h-5 text-gray-500 mt-2 hidden sm:block" />
                    {ALL_CATEGORIES.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`
                                px-6 py-2 rounded-full font-semibold text-sm tracking-wide transition duration-300
                                ${selectedCategory === category 
                                    ? 'bg-red-600 text-white shadow-md transform scale-105' 
                                    : 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-700'
                                }
                            `}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredProducts.map((product, index) => (
                   <div 
                            key={product.id} 
                            // Staggered animation effect
                            className={`
                                bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100 
                                transition duration-500 hover:shadow-2xl hover:shadow-red-100/50 hover:scale-[1.03]
                                group animate-fadeInUp
                            `}
                            style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                        >
                            {/* Product Image Area */}
                      <div className="relative overflow-hidden">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" 
                                />
                                {/* Category Badge on image */}
                                <span className="absolute top-3 left-3 text-xs font-bold uppercase tracking-wider text-red-700 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-md">
                                    {product.category}
                                </span>
                            </div>

                      <div className="p-5">
                       <h3 className="text-lg font-extrabold text-gray-900 truncate">{product.name}</h3>
                       <p className="mt-1 h-10 text-gray-500 text-sm overflow-hidden">{product.description}</p>
                       
                                {/* Price and Action */}
                       <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                            <span className="text-2xl font-black text-red-700">{""}</span>
                            <button 
                               className="px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition flex items-center shadow-lg"
      onClick={() => {window.open("https://wa.me/+919876543210")}}
                            >
                                        <ShoppingBag className="w-4 h-4 mr-2" />
                               Inquire
                            </button>
                        </div>
                      </div>
                   </div>
                ))}
             </div>
                
                {/* Bulk Order CTA */}
             <div className="mt-20 p-8 bg-white border-l-4 border-red-600 shadow-2xl rounded-xl text-center md:text-left flex flex-col md:flex-row items-center justify-between animate-fadeInUp [animation-delay:0.9s]">
                    <div>
                    <h4 className="text-2xl font-extrabold text-gray-900">Need Bulk Orders or Custom Solutions?</h4>
                    <p className="mt-2 text-lg text-gray-600">We cater to schools, businesses, and large fitness chains. Contact us directly for a personalized quote.</p>
                    </div>
                    <button 
                        className="mt-6 md:mt-0 flex-shrink-0 px-8 py-3 bg-red-600 text-white font-bold rounded-lg shadow-xl hover:bg-red-700 transition duration-300 transform hover:scale-[1.05] flex items-center"
      onClick={() => {window.open("https://wa.me/+919876543210")}}
                    >
                        Request Quote
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
             </div>
          </div>
       </section>
    );
};

export default ProductsPage;