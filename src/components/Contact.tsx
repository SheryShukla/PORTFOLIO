/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, Linkedin, Github, Send, Sparkles, CheckCircle2, AlertCircle, Copy, Check } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Contact() {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactDetails = [
    {
      label: "Email Address",
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
    },
    {
      label: "LinkedIn Profile",
      value: "linkedin.com/in/shery-shukla",
      href: PERSONAL_INFO.linkedin,
      icon: Linkedin,
    },
    {
      label: "GitHub Handle",
      value: "github.com/sheryshukla",
      href: PERSONAL_INFO.github,
      icon: Github,
    },
    {
      label: "Direct Line",
      value: PERSONAL_INFO.phone,
      href: `tel:${PERSONAL_INFO.phone}`,
      icon: Phone,
    },
  ];

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => {
      setCopiedText(null);
    }, 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const errors = { ...prev };
        delete errors[name];
        return errors;
      });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) errors.name = "Full name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim()) errors.subject = "Subject line is required";
    if (!formData.message.trim()) errors.message = "Message cannot be empty";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    // Simulate premium backend network dispatch latency
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-deep-space">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-purple-300/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-electric-orange font-mono text-sm uppercase tracking-widest mb-3">
            <Mail className="w-4 h-4" />
            <span>07 . Contact Dispatch</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-crisp-ivory tracking-tight">
            Connect Secure Channels
          </h2>
          <p className="text-crisp-ivory/60 text-sm mt-3 max-w-xl mx-auto">
            Discuss open roles, project collaborations, system performance targets, or architectural requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Column 1: Contact coordinates info cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {contactDetails.map((coord, idx) => {
                const IconComp = coord.icon;
                const isCopied = copiedText === coord.label;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="group relative flex items-center justify-between p-5 rounded-xl glass-panel border border-[#a152de]/15 hover:border-electric-orange/30 transition-all duration-300 shadow-md bg-white/70"
                  >
                    <div className="flex items-center space-x-4">
                      {/* Interactive responsive icon */}
                      <div className="p-3.5 rounded-lg bg-electric-orange/10 border border-electric-orange/20 text-electric-orange group-hover:scale-110 transition-transform duration-300">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <span className="font-mono text-[9px] text-crisp-ivory/60 uppercase block tracking-wider leading-none mb-1 font-semibold">
                          {coord.label}
                        </span>
                        <a
                          href={coord.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display font-bold text-sm sm:text-base text-crisp-ivory/90 hover:text-electric-orange transition-colors break-all"
                        >
                          {coord.value}
                        </a>
                      </div>
                    </div>

                    {/* Quick Clipboard Copy Widget */}
                    <button
                      onClick={() => handleCopy(coord.value, coord.label)}
                      className="p-2 ml-2 rounded-lg bg-purple-100 border border-purple-200 text-crisp-ivory/70 hover:text-crisp-ivory hover:bg-purple-200 transition-all focus:outline-none cursor-pointer"
                      title="Copy to Clipboard"
                    >
                      {isCopied ? (
                        <Check className="w-4 h-4 text-emerald-600 font-bold" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Micro instructions badge for recruiters */}
            <div className="glass-panel border-l-4 border-l-electric-orange p-5 rounded-r-xl bg-[#a152de]/5 border border-[#a152de]/12">
              <span className="font-mono text-xs text-electric-orange font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Professional Availability
              </span>
              <p className="text-crisp-ivory/70 text-xs mt-2 leading-relaxed">
                I am currently open to Full Stack Developer opportunities. Feel free to copy my credentials, check my repository projects, or send a message directly.
              </p>
            </div>
          </div>

          {/* Column 2: Pure glassmorphic messaging form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative p-6 sm:p-8 rounded-2xl glass-panel border border-[#a152de]/15 bg-white/70 shadow-2xl"
            >
              <h3 className="font-display font-extrabold text-xl text-crisp-ivory mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
                
                {/* Name */}
                <div className="text-left">
                  <label htmlFor="form-name" className="block text-xs font-semibold tracking-wider text-crisp-ivory/75 uppercase mb-2 font-mono">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="E.g. Jane Doe"
                    className={`w-full px-4 py-3.5 rounded-lg bg-white/95 border text-crisp-ivory font-medium text-sm transition-all focus:outline-none focus:bg-white ${
                      formErrors.name
                        ? "border-red-500/50 focus:ring-1 focus:ring-red-500"
                        : "border-purple-200 focus:border-electric-orange focus:ring-1 focus:ring-electric-orange"
                    }`}
                  />
                  {formErrors.name && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1 font-semibold">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="text-left">
                  <label htmlFor="form-email" className="block text-xs font-semibold tracking-wider text-crisp-ivory/75 uppercase mb-2 font-mono">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="form-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="E.g. jane@company.com"
                    className={`w-full px-4 py-3.5 rounded-lg bg-white/95 border text-crisp-ivory font-medium text-sm transition-all focus:outline-none focus:bg-white ${
                      formErrors.email
                        ? "border-red-500/50 focus:ring-1 focus:ring-red-500"
                        : "border-purple-200 focus:border-electric-orange focus:ring-1 focus:ring-electric-orange"
                    }`}
                  />
                  {formErrors.email && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1 font-semibold">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.email}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div className="text-left">
                  <label htmlFor="form-subject" className="block text-xs font-semibold tracking-wider text-crisp-ivory/75 uppercase mb-2 font-mono">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    id="form-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="E.g. Collaboration Proposal"
                    className={`w-full px-4 py-3.5 rounded-lg bg-white/95 border text-crisp-ivory font-medium text-sm transition-all focus:outline-none focus:bg-white ${
                      formErrors.subject
                        ? "border-red-500/50 focus:ring-1 focus:ring-red-500"
                        : "border-purple-200 focus:border-electric-orange focus:ring-1 focus:ring-electric-orange"
                    }`}
                  />
                  {formErrors.subject && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1 font-semibold">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.subject}
                    </p>
                  )}
                </div>

                {/* Message Body */}
                <div className="text-left">
                  <label htmlFor="form-message" className="block text-xs font-semibold tracking-wider text-crisp-ivory/75 uppercase mb-2 font-mono">
                    Construct Message
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Type your message in detail here..."
                    className={`w-full px-4 py-3.5 rounded-lg bg-white/95 border text-crisp-ivory font-medium text-sm transition-all focus:outline-none focus:bg-white resize-none ${
                      formErrors.message
                        ? "border-red-500/50 focus:ring-1 focus:ring-red-500"
                        : "border-purple-200 focus:border-electric-orange focus:ring-1 focus:ring-electric-orange"
                    }`}
                  />
                  {formErrors.message && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1 font-semibold">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.message}
                    </p>
                  )}
                </div>

                {/* Secure dispatch submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-4 rounded-lg bg-electric-orange hover:bg-purple-700 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-semibold text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(161,82,222,0.2)] cursor-pointer focus:outline-none font-sans"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending Message...</span>
                    </span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Inline Toast Success Prompt */}
                <AnimatePresence>
                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 flex items-start space-x-3 mt-4"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
                      <div className="text-left">
                        <p className="font-extrabold text-sm text-emerald-800">Transmission Success!</p>
                        <p className="text-xs text-emerald-700/90 mt-1 font-medium">
                          Thank you for reaching out! Shery will review your credentials and reply shortly.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
