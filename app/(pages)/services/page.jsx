"use client";

import FadeIn from "@/app/components/(animations)/FadeIn";
import { motion } from "framer-motion";
import { 
  HeartHandshake, 
  Users, 
  Globe, 
  Lightbulb, 
  Shield, 
  Sparkles 
} from "lucide-react";

// Page config
const PageTitle = "Our Services";
const PageDescription = "We connect passionate volunteers with meaningful causes worldwide through innovative, impactful, and accessible programs.";

const services = [
  {
    icon: <HeartHandshake className="w-12 h-12 text-emerald-600" />,
    title: "Skill-Based Volunteering",
    description: "Use your professional skills — design, coding, marketing, translation — to help NGOs and communities grow.",
  },
  {
    icon: <Users className="w-12 h-12 text-teal-600" />,
    title: "Micro-Volunteering",
    description: "Contribute in small bursts of time. Perfect for busy professionals who still want to make a difference.",
  },
  {
    icon: <Globe className="w-12 h-12 text-indigo-600" />,
    title: "Global Opportunities",
    description: "Work with organizations from over 50 countries. Remote or on-site — you choose how and where to help.",
  },
  {
    icon: <Lightbulb className="w-12 h-12 text-amber-600" />,
    title: "Project Matching",
    description: "Our smart system matches your skills, interests, and availability with the perfect project.",
  },
  {
    icon: <Shield className="w-12 h-12 text-rose-600" />,
    title: "Safe & Verified NGOs",
    description: "Every organization is carefully vetted so you can volunteer with complete peace of mind.",
  },
  {
    icon: <Sparkles className="w-12 h-12 text-purple-600" />,
    title: "Impact Tracking",
    description: "See the real difference you’re making with progress reports, testimonials, and success stories.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 via-teal-50 to-cyan-50 py-16 px-4">
      <div className="container-default max-w-7xl mx-auto">

        {/* Hero Section */}
        <FadeIn>
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl font-bold bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6"
            >
              {PageTitle}
            </motion.h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              {PageDescription}
            </p>
          </div>
        </FadeIn>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10, scale: 1.03 }}
                className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-white/30 hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center justify-center w-20 h-20 bg-linear-to-br from-emerald-100 to-teal-100 rounded-2xl mb-6 mx-auto">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 text-center mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Call to Action */}
        <FadeIn delay={0.6}>
          <div className="mt-20 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <a
                href="/opportunities"
                className="inline-flex items-center gap-3 bg-linear-to-r from-emerald-500 to-teal-600 text-white font-bold text-xl px-10 py-5 rounded-2xl shadow-xl hover:shadow-emerald-500/50 transition-all duration-300"
              >
                <Sparkles className="w-6 h-6" />
                Explore Opportunities Now
              </a>
            </motion.div>
            <p className="text-gray-600 mt-6 text-lg">
              Join thousands of volunteers already making an impact
            </p>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}