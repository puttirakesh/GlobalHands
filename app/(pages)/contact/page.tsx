"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import FadeIn from "@/app/components/(animations)/FadeIn";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaCheckCircle, FaTimesCircle, FaSpinner } from "react-icons/fa";
import { GeistSans } from "geist/font/sans";
import { CheckCircle, Loader2, XCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (result.success) {
        setStatus({ type: 'success', message: result.message });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({ type: 'error', message: result.error || 'Failed to send message' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Network error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: <FaEnvelope className="w-6 h-6" />, label: "Email", value: "hello@globalhands.org" },
    { icon: <FaPhone className="w-6 h-6" />, label: "Phone", value: "+1 (555) 123-4567" },
    { icon: <FaMapMarkerAlt className="w-6 h-6" />, label: "Address", value: "Global Headquarters, Virtual World" },
  ];

  return (
    <div className={`${GeistSans.className} min-h-screen bg-linear-to-br from-emerald-50 via-teal-50 to-cyan-50 py-16 px-4`}>
      <div className="container-default max-w-7xl mx-auto">
        {/* Hero */}
        <section className="text-center py-24">
          <FadeIn delay={0.1}>
            <h1 className="text-5xl md:text-7xl font-extrabold bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6">
              Get In Touch
            </h1>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              We&apos;re here to help. Share your thoughts, questions, or ideas — let&apos;s make an impact together.
            </p>
          </FadeIn>
        </section>

        {/* Form + Info Grid */}
        <section className="py-20">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <FadeIn delay={0.2}>
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6 bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-white/20"
              >
                {status && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-center gap-3 p-4 rounded-xl ${
                      status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {status.type === 'success' ? <CheckCircle /> : <XCircle />}
                    <span>{status.message}</span>
                  </motion.div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea
                    rows={6}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-linear-to-r from-emerald-500 to-teal-600 text-white font-bold py-4 rounded-xl hover:from-emerald-600 hover:to-teal-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg disabled:opacity-70 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </motion.form>
            </FadeIn>

            {/* Contact Info */}
            <FadeIn delay={0.4}>
              <div className="space-y-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Contact Information</h2>
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-6 bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20"
                  >
                    <div className="p-4 bg-linear-to-br from-emerald-100 to-teal-100 rounded-2xl text-emerald-600">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">{info.label}</p>
                      <Link href={info.label === "Email" ? `mailto:${info.value}` : "#"} className="font-bold text-gray-800 hover:text-emerald-600 transition-colors">
                        {info.value}
                      </Link>
                    </div>
                  </motion.div>
                ))}

                {/* Socials */}
                <div className="pt-8 border-t border-gray-200">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Follow Us</h3>
                  <div className="flex gap-4">
                    {[
                      { icon: FaFacebook, href: "#" },
                      { icon: FaTwitter, href: "#" },
                      { icon: FaLinkedin, href: "#" },
                      { icon: FaInstagram, href: "#" },
                    ].map((social, index) => (
                      <Link key={index} href={social.href} className="p-4 bg-gray-100 rounded-full text-gray-800 hover:bg-emerald-100 hover:text-emerald-600 transition-all">
                        <social.icon className="w-6 h-6" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-white/50 rounded-3xl shadow-xl border border-white/20">
          <FadeIn>
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Frequently Asked Questions</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { q: "How do I get started?", a: "Sign up, complete your profile, and browse opportunities that match your skills." },
              { q: "Is it free to volunteer?", a: "Yes! GlobalHands is completely free for volunteers and NGOs." },
              { q: "Can I volunteer remotely?", a: "Absolutely—most opportunities are virtual, perfect for global participation." },
              { q: "What if I need help?", a: "Our support team is available 24/7 via email or chat." },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="p-6 bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}