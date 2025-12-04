"use client";

import { useRef } from "react";
import Link from "next/link";
import FadeIn from "@/app/components/(animations)/FadeIn";
import { motion } from "framer-motion";
import { FaUsers, FaShieldAlt, FaGlobe, FaBrain, FaHeart, FaRocket, FaChartLine } from "react-icons/fa";
import { GeistSans } from "geist/font/sans";

const timelineItems = [
  { year: "2020", title: "Founded", description: "GlobalHands was born from a vision to connect volunteers worldwide.", icon: <FaRocket className="w-8 h-8" /> },
  { year: "2021", title: "First Matches", description: "Matched 1,000 volunteers with NGOs across 20 countries.", icon: <FaGlobe className="w-8 h-8" /> },
  { year: "2023", title: "AI Integration", description: "Launched AI-driven recommendations and gamification features.", icon: <FaBrain className="w-8 h-8" /> },
  { year: "2025", title: "Global Impact", description: "Reached 50,000+ volunteers in 120+ countries.", icon: <FaChartLine className="w-8 h-8" /> },
];

const teamMembers = [
  { name: "Alice Johnson", role: "CEO & Founder", image: "👩‍💼", bio: "Passionate about social impact and technology." },
  { name: "Bob Smith", role: "CTO", image: "👨‍💻", bio: "Tech wizard building seamless experiences." },
  { name: "Carol Lee", role: "Head of Partnerships", image: "🤝", bio: "Connecting NGOs and volunteers globally." },
  { name: "David Kim", role: "Community Manager", image: "👥", bio: "Fostering our vibrant volunteer community." },
];

const testimonials = [
  { quote: "GlobalHands changed my life—volunteering remotely has been incredibly rewarding!", author: "Sarah T.", role: "Volunteer" },
  { quote: "As an NGO, we've found amazing talent through this platform. Highly recommend!", author: "Mike R.", role: "NGO Director" },
  { quote: "The AI matching is spot on. I found my perfect cause in minutes!", author: "Emma L.", role: "Intern" },
];

export default function AboutPage() {
  const timelineRef = useRef(null);

  return (
    <div className={`${GeistSans.className} min-h-screen bg-linear-to-br from-emerald-50 via-teal-50 to-cyan-50 py-16 px-4`}>
      <div className="container-default max-w-7xl mx-auto">
        {/* Hero */}
        <section className="py-24 text-center">
          <FadeIn delay={0.1}>
            <h1 className="text-5xl md:text-7xl font-extrabold bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6">
              About GlobalHands
            </h1>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
              We&apos;re a passionate team dedicated to bridging the gap between volunteers and meaningful causes worldwide. Since 2020, we&apos;ve empowered thousands to create lasting impact.
            </p>
          </FadeIn>
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            className="inline-block p-4 bg-linear-to-br from-emerald-100 to-teal-100 rounded-full text-emerald-600"
          >
            <FaHeart className="w-8 h-8" />
          </motion.div>
        </section>

        {/* Mission */}
        <section className="py-20">
          <div className="grid lg:grid-cols-2 gap-16">
            <FadeIn delay={0.1}>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                To empower individuals and organizations to create positive change through innovative volunteering solutions.
              </p>
              <div className="space-y-6">
                {[
                  { icon: <FaUsers />, title: "Connect", desc: "Link volunteers with NGOs seamlessly." },
                  { icon: <FaShieldAlt />, title: "Impact", desc: "Ensure safe and meaningful experiences." },
                  { icon: <FaGlobe />, title: "Global", desc: "Foster cross-cultural understanding." },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-4"
                  >
                    <div className="p-3 bg-emerald-100 rounded-full text-emerald-600">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="relative h-96 bg-linear-to-br from-emerald-200 to-teal-200 rounded-3xl shadow-xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20">
                  🌍
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20" ref={timelineRef}>
          <FadeIn>
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Our Journey</h2>
          </FadeIn>
          <div className="relative">
            <motion.div
              className="absolute left-1/2 w-1 bg-emerald-500 transform -translate-x-1/2"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              style={{ originY: 0 }}
            />
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} items-center mb-16`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center z-10 shadow-lg border border-emerald-500">
                  {item.icon}
                </div>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8' : 'pr-8'}`}>
                  <p className="text-xl font-bold text-emerald-600">{item.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="py-20">
          <FadeIn>
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Meet Our Team</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20"
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white/50 rounded-3xl shadow-xl border border-white/20">
          <FadeIn>
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">What Our Community Says</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="p-6 bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 italic text-gray-600"
              >
                <p className="mb-4">&quot;{testimonial.quote}&quot;</p>
                <div className="text-right">
                  <p className="font-bold text-gray-800">— {testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 text-center">
          <FadeIn>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Ready to Join the Movement?</h2>
            <p className="text-xl text-gray-600 mb-8">Be part of something bigger.</p>
            <Link
              href="/explore"
              className="inline-flex items-center gap-3 px-10 py-5 bg-linear-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-2xl hover:from-emerald-600 hover:to-teal-700 transition-all shadow-lg"
            >
              Explore Opportunities
              <FaRocket className="w-6 h-6" />
            </Link>
          </FadeIn>
        </section>
      </div>
    </div>
  );
}