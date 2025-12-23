import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { contactInfo } from '../mock';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call - will be replaced with actual backend call
    setTimeout(() => {
      setSubmitMessage('Thank you! Your message has been sent successfully. We will contact you within 24 hours.');
      setIsSubmitting(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        budget: '',
        service: '',
        message: '',
      });

      // Clear message after 5 seconds
      setTimeout(() => {
        setSubmitMessage('');
      }, 5000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-playfair font-bold text-[#d4af37] mb-8">
            <span className="relative inline-block">
              Contact Us
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[#d4af37] via-[#f5e6a4] to-[#d4af37]"></div>
            </span>
          </h2>
          <p className="text-xl text-[#b8b8b8] max-w-3xl mx-auto">
            Get in touch for premium embroidery & jacquard design inquiries
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-10">
            <div>
              <h3 className="text-3xl font-playfair font-semibold text-[#d4af37] mb-8">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div className="cinematic-card flex items-center space-x-5 p-5 rounded-2xl bg-black/40 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/50 transition-all duration-500">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] flex items-center justify-center shadow-lg shadow-[#d4af37]/50">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-[#b8b8b8] text-sm">Phone</p>
                    <p className="text-white font-bold text-xl">{contactInfo.phone}</p>
                  </div>
                </div>

                <div className="cinematic-card flex items-center space-x-5 p-5 rounded-2xl bg-black/40 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/50 transition-all duration-500">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] flex items-center justify-center shadow-lg shadow-[#d4af37]/50">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-[#b8b8b8] text-sm">Email</p>
                    <p className="text-white font-bold text-xl break-all">{contactInfo.email}</p>
                  </div>
                </div>

                <div className="cinematic-card flex items-center space-x-5 p-5 rounded-2xl bg-black/40 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/50 transition-all duration-500">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] flex items-center justify-center shadow-lg shadow-[#d4af37]/50">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-[#b8b8b8] text-sm">Location</p>
                    <p className="text-white font-bold text-xl">{contactInfo.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div>
              <h3 className="text-3xl font-playfair font-semibold text-[#d4af37] mb-8">
                Business Hours
              </h3>
              <div className="space-y-4 p-5 rounded-2xl bg-black/40 backdrop-blur-md border border-[#d4af37]/20">
                {contactInfo.businessHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-[#d4af37]/10 last:border-b-0">
                    <span className="text-[#b8b8b8]">{schedule.day}</span>
                    <span className="text-white font-semibold">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="rounded-3xl p-8 bg-black/40 backdrop-blur-md border border-[#d4af37]/20">
              <h3 className="text-3xl font-playfair font-semibold text-[#d4af37] mb-8">
                Send Us a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[#d4af37] mb-3 font-medium">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input-enhanced w-full px-5 py-4 rounded-xl text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-[#d4af37] mb-3 font-medium">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input-enhanced w-full px-5 py-4 rounded-xl text-white focus:outline-none"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-[#d4af37] mb-3 font-medium">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input-enhanced w-full px-5 py-4 rounded-xl text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-[#d4af37] mb-3 font-medium">
                      Budget Range (₹)
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="form-input-enhanced w-full px-5 py-4 rounded-xl text-white focus:outline-none"
                    >
                      <option value="">Select budget</option>
                      <option value="10000-25000">₹10,000 - ₹25,000</option>
                      <option value="25000-50000">₹25,000 - ₹50,000</option>
                      <option value="50000-100000">₹50,000 - ₹1,00,000</option>
                      <option value="100000+">₹1,00,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-[#d4af37] mb-3 font-medium">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="form-input-enhanced w-full px-5 py-4 rounded-xl text-white focus:outline-none"
                  >
                    <option value="">Select a service</option>
                    <option value="embroidery">Embroidery Design</option>
                    <option value="jacquard">Jacquard Design</option>
                    <option value="custom">Custom Textile</option>
                    <option value="consultation">Design Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[#d4af37] mb-3 font-medium">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="form-input-enhanced w-full px-5 py-4 rounded-xl text-white focus:outline-none"
                  ></textarea>
                </div>

                {submitMessage && (
                  <div className="p-5 bg-green-900/30 text-green-400 rounded-xl border border-green-700/50 animate-fade-in">
                    {submitMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] text-black font-bold rounded-xl text-lg hover:shadow-2xl hover:shadow-[#d4af37]/50 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-3" size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;