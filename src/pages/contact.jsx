import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Send, Clock } from 'lucide-react';

// Use this component as the primary component for the contact page
const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submissionMessage, setSubmissionMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (submissionMessage) setSubmissionMessage(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    console.log('Form Submitted:', formData);
    setSubmissionMessage('Thank you for your message! We will get back to you shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' }); 
    
    // Clear the confirmation message after 5 seconds
    setTimeout(() => setSubmissionMessage(null), 5000);
  };

  return (
    <section className="min-h-screen py-16 md:py-24 bg-gray-50 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header (Fully Responsive Typography) */}
        <div className="text-center mb-16 px-4">
          <h2 className="text-lg text-red-700 font-extrabold tracking-widest uppercase mb-1">Get In Touch</h2>
          <p className="mt-2 text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900">
            Let's Start the <span className="text-red-600">Conversation</span>
          </p>
          <p className="mt-4 max-w-4xl mx-auto text-base sm:text-xl text-gray-600">
            Whether for bulk inquiries, product support, or strategic partnerships, we're here to help.
          </p>
        </div>

        {/* Submission Message Display */}
        {submissionMessage && (
          <div className="max-w-4xl mx-auto mb-10 flex items-center p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-xl shadow-md">
            <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0" />
            <p className="font-medium">{submissionMessage}</p>
          </div>
        )}

        {/* Main Content Grid (Responsive: 1 column on mobile, 3 columns on desktop) */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          
          {/* Contact Information Block */}
          <div className="md:col-span-1 space-y-8 p-8 sm:p-10 bg-red-700 rounded-3xl shadow-2xl">
            <h4 className="text-2xl sm:text-3xl font-extrabold text-white border-b border-red-500 pb-3">Our Details</h4>
            
            {/* Email */}
            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 sm:w-7 sm:h-7 text-red-300 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-white uppercase text-xs sm:text-sm tracking-wider">Email Address</p>
                <p className="text-red-100 mt-1 text-sm break-words">innovatechsolutions196@gmail.com</p>
              </div>
            </div>
            
            {/* Phone */}
            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 sm:w-7 sm:h-7 text-red-300 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-white uppercase text-xs sm:text-sm tracking-wider">Phone</p>
                <p className="text-red-100 mt-1 text-sm">+91 8437589196</p>
              </div>
            </div>
            
            {/* Address */}
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-red-300 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-white uppercase text-xs sm:text-sm tracking-wider">Corporate Address</p>
                <p className="text-red-100 mt-1 text-sm">123 Sports Plaza, MSME Zone, New Delhi, 110001, India</p>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="flex items-start space-x-4 pt-4 border-t border-red-500/50">
              <Clock className="w-6 h-6 sm:w-7 sm:h-7 text-red-300 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-white uppercase text-xs sm:text-sm tracking-wider">Business Hours</p>
                <p className="text-red-100 mt-1 text-sm">Mon - Sat: 9:00 AM - 6:00 PM (IST)</p>
              </div>
            </div>
          </div>

          {/* Contact Form (Responsive: 2 columns on desktop) */}
          <div className="md:col-span-2 p-8 sm:p-10 bg-white rounded-3xl shadow-2xl">
            <h4 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-8 border-b pb-4">Send Us a Message</h4>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name and Email (Responsive: 1 column on mobile, 2 columns on tablet/desktop) */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-inner bg-gray-50 focus:ring-red-500 focus:border-red-500 transition"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-inner bg-gray-50 focus:ring-red-500 focus:border-red-500 transition"
                  />
                </div>
              </div>
              
              {/* Subject Field */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject / Inquiry Type</label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-inner bg-gray-50 focus:ring-red-500 focus:border-red-500 transition"
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Detailed Message</label>
                <textarea
                  name="message"
                  id="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-inner bg-gray-50 focus:ring-red-500 focus:border-red-500 transition"
                ></textarea>
              </div>
              
              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-xl shadow-red-500/30 text-lg font-bold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-150 transform hover:scale-[1.005] items-center"
              >
                <Send className="w-5 h-5 mr-3" />
                Send Message
              </button>
            </form>
          </div>
        </div>
        
        {/* Map Section (Fully Responsive) */}
        <div className="mt-20 px-0 sm:px-4">
          <h4 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6 text-center">Find Us On The Map</h4>
          <div className="w-full h-80 sm:h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-red-600/50">
            {/* The iframe is inherently responsive to its container's width/height */}
            <iframe 
              title="Headquarters Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d644.194459515585!2d75.53248313760086!3d31.335838644245236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5aacfaf30b8b%3A0xade94fe56b4e0483!2sSports%20And%20Surgical%20Complex%2C%20Kapurthala%20Rd%2C%20Basti%20Bawa%20Khel%2C%20Jalandhar%2C%20Punjab%20144002!5e0!3m2!1sen!2sin!4v1763203171041!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// Main App component to be exported
const App = () => (
  // Load Inter font via CDN/global styles for optimal appearance
  <>
    <style>
      {`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
        .font-inter {
            font-family: 'Inter', sans-serif;
        }
        /* Optional: Add slight transition for smooth UI changes */
        * {
            transition: background-color 0.2s, border-color 0.2s, color 0.2s, box-shadow 0.2s;
        }
      `}
    </style>
    <ContactPage />
  </>
);

export default App;