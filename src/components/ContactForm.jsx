import React, { useState } from 'react';
import { CONTACT_EMAIL } from '../utils/constants';
import { Send, Mail } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name) tempErrors.name = "Name is required";
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.message) tempErrors.message = "Message is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
      const body = encodeURIComponent(formData.message);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setSubmitted(false);
      }, 2000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h3 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accentDark to-cyanAccent mb-4">Let's Connect</h3>
          <p className="text-slate-600 text-lg">Have a project in mind or want to chat? I'd love to hear from you.</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-navy mb-3">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-cyanAccent outline-none transition-all ${errors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-cyanAccent'}`}
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-500 text-sm mt-2 font-medium">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-navy mb-3">Your Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-3.5 text-slate-400" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-cyanAccent outline-none transition-all ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-cyanAccent'}`}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-2 font-medium">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-navy mb-3">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-cyanAccent outline-none transition-all resize-none ${errors.message ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-cyanAccent'}`}
                placeholder="Tell me about your project or idea..."
              ></textarea>
              {errors.message && <p className="text-red-500 text-sm mt-2 font-medium">{errors.message}</p>}
            </div>

            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-cyanAccent to-blue-600 text-white font-semibold py-4 rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 focus:ring-4 focus:ring-cyan-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Send Message
            </button>
          </form>

          {submitted && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center font-medium">
              ✓ Message sent! I'll get back to you soon.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;