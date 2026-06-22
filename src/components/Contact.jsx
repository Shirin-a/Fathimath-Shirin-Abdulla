import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Send, AlertCircle, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Format WhatsApp message
    const whatsappMessage = `Hi, I'm ${formData.name}.\n\n${formData.message}\n\nMy email is: ${formData.email}`;
    const whatsappUrl = `https://wa.me/919567774663?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');

    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Auto reset success message after 5 seconds
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-bg">
      {/* Background radial highlights */}
      <div className="absolute bottom-1/4 left-1/4 -translate-x-1/2 w-80 h-80 rounded-full bg-ece-blue/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4"
          >
            Get In <span className="bg-linear-to-r from-ece-blue to-ece-purple bg-clip-text text-transparent">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-linear-to-r from-ece-blue to-ece-purple mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6 w-full"
          >
            <h3 className="text-2xl font-bold text-white tracking-wide">
              Contact Information
            </h3>
            
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Have a project, a lab collaboration, or an opportunity in mind? Feel free to reach out via email, phone, or the contact form. I would love to connect!
            </p>

            {/* Email Card */}
            <a
              href="mailto:fathimathshirin64@gmail.com"
              className="flex items-center gap-4 p-5 rounded-xl bg-white/2 border border-white/5 hover:border-ece-blue/30 transition-all shadow-md group cursor-pointer block"
            >
              <div className="p-3 rounded-lg bg-ece-blue/10 text-ece-blue group-hover:bg-ece-blue/20 transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm sm:text-base">Email</h4>
                <p className="text-gray-400 text-xs sm:text-sm mt-0.5 group-hover:text-ece-blue transition-colors">
                  fathimathshirin64@gmail.com
                </p>
              </div>
            </a>

            {/* Phone Card */}
            <a
              href="tel:+919567774663"
              className="flex items-center gap-4 p-5 rounded-xl bg-white/2 border border-white/5 hover:border-ece-purple/30 transition-all shadow-md group cursor-pointer block"
            >
              <div className="p-3 rounded-lg bg-ece-purple/10 text-ece-purple group-hover:bg-ece-purple/20 transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm sm:text-base">Phone</h4>
                <p className="text-gray-400 text-xs sm:text-sm mt-0.5 group-hover:text-ece-purple transition-colors">
                  +91 9567774663
                </p>
              </div>
            </a>

            {/* Quick Links Header */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <h4 className="text-xs font-semibold text-white tracking-widest uppercase">
                Find Me On
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/3 border border-white/8 hover:border-ece-blue/30 text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  <Linkedin className="w-4 h-4 text-ece-blue" /> LinkedIn
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/3 border border-white/8 hover:border-ece-blue/30 text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  <Github className="w-4 h-4 text-white" /> GitHub
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 w-full"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 relative overflow-hidden shadow-xl">
              
              {/* Form Success Animation */}
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-6">
                      <CheckCircle className="w-12 h-12" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-gray-400 text-sm sm:text-base max-w-sm">
                      Thank you for reaching out. I'll read your message and get back to you as soon as possible.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-gray-300 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg bg-black/40 border text-white text-sm sm:text-base placeholder-gray-500 focus:outline-hidden focus:border-ece-blue transition-all ${
                          errors.name ? 'border-rose-500/50' : 'border-white/10'
                        }`}
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <span className="flex items-center gap-1 mt-2 text-xs text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-gray-300 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg bg-black/40 border text-white text-sm sm:text-base placeholder-gray-500 focus:outline-hidden focus:border-ece-blue transition-all ${
                          errors.email ? 'border-rose-500/50' : 'border-white/10'
                        }`}
                        placeholder="yourname@example.com"
                      />
                      {errors.email && (
                        <span className="flex items-center gap-1 mt-2 text-xs text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-gray-300 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg bg-black/40 border text-white text-sm sm:text-base placeholder-gray-500 focus:outline-hidden focus:border-ece-blue transition-all resize-none ${
                          errors.message ? 'border-rose-500/50' : 'border-white/10'
                        }`}
                        placeholder="Tell me about your project, query, or invitation..."
                      />
                      {errors.message && (
                        <span className="flex items-center gap-1 mt-2 text-xs text-rose-400">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                        </span>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-linear-to-r from-ece-blue to-ece-purple text-white font-bold hover:brightness-110 shadow-lg cursor-pointer hover:shadow-ece-blue/10 active:scale-98 disabled:opacity-55 disabled:cursor-not-allowed transition-all"
                    >
                      {isSubmitting ? (
                        <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      ) : (
                        <>
                          Send Message <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
