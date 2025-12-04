// app/page.tsx
"use client";

import Link from "next/link";
import FadeIn from "@/app/components/(animations)/FadeIn";
import { 
  FaSearchengin, 
  FaConnectdevelop, 
  FaTrophy, 
  FaUsers, 
  FaGlobe, 
  FaHeart, 
  FaRocket, 
  FaAward, 
  FaChartLine, 
  FaShieldAlt, 
  FaBrain, 
  FaGem, 
  FaLeaf,
  FaArrowRight
} from "react-icons/fa";
import { useEffect, useRef, useState } from "react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}

function FeatureCard({ icon, title, description, delay = 0 }: FeatureCardProps) {
  return (
    <FadeIn delay={delay}>
      <div className="group relative bg-card/90 backdrop-blur-md p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 border border-border/50 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="relative flex justify-center mb-6">
          <div className="p-4 bg-linear-to-r from-primary via-blue-500 to-secondary rounded-2xl group-hover:scale-110 transition-all duration-500 shadow-lg">
            <span className="text-3xl text-white drop-shadow-md">{icon}</span>
          </div>
        </div>
        <h3 className="relative text-2xl font-bold text-foreground mb-4 text-center group-hover:text-primary transition-colors duration-500">
          {title}
        </h3>
        <p className="relative text-muted-foreground text-center leading-relaxed text-base">
          {description}
        </p>
      </div>
    </FadeIn>
  );
}

interface OpportunityCardProps {
  title: string;
  description: string;
  category: string;
  volunteers: number;
  duration: string;
  delay?: number;
}

function OpportunityCard({ title, description, category, volunteers, duration, delay = 0 }: OpportunityCardProps) {
  return (
    <FadeIn delay={delay}>
      <div className="group relative bg-card/90 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-xl transition-all duration-700 transform hover:-translate-y-1 overflow-hidden border border-border/50">
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary via-blue-500 to-secondary"></div>
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <span className="px-3 py-1 bg-linear-to-r from-primary/10 to-secondary/10 text-primary rounded-full text-xs font-semibold border border-primary/20">
              {category}
            </span>
            <div className="flex items-center text-muted-foreground text-xs font-medium">
              <FaUsers className="mr-1 text-primary text-sm" />
              {volunteers}+
            </div>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-500">
            {title}
          </h3>
          <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
            {description}
          </p>
          <div className="flex justify-between items-center">
            <span className="text-xs text-muted-foreground flex items-center font-medium">
              <FaChartLine className="mr-1 text-primary text-sm" />
              {duration}
            </span>
            <button className="group/btn px-4 py-2 bg-linear-to-r from-primary to-secondary text-white rounded-lg hover:from-secondary hover:to-primary transition-all duration-300 text-xs font-semibold shadow-md hover:shadow-lg transform hover:scale-105 flex items-center">
              Learn More
              <FaArrowRight className="ml-1 text-xs group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

interface GalleryImageProps {
  src: string;
  alt: string;
  title: string;
  description: string;
  delay?: number;
}

function GalleryImage({ src, alt, title, description, delay = 0 }: GalleryImageProps) {
  return (
    <FadeIn delay={delay}>
      <div className="group relative bg-card/90 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-700 transform hover:-translate-y-1 border border-border/50">
        <div className="relative overflow-hidden">
          <div 
            className="w-full h-48 bg-linear-to-br from-primary/20 via-blue-500/10 to-secondary/20 flex items-center justify-center"
            style={{ 
              backgroundImage: `url(${src})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center' 
            }}
          >
            {!src.startsWith('http') && <span className="text-4xl opacity-20">{src}</span>}
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-end p-4">
            <div className="w-full text-foreground">
              <h4 className="font-bold text-lg mb-1">{title}</h4>
              <p className="text-sm opacity-90 leading-relaxed">{description}</p>
            </div>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

interface Stat {
  number: string;
  label: string;
  icon: React.ReactNode;
}

function AnimatedStat({ stat, index }: { stat: Stat; index: number }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isVisible) {
        setIsVisible(true);
        const target = parseFloat(stat.number.replace(/[^\d.]/g, ''));
        const increment = target / 30;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(current);
          }
        }, 50);
      }
    });

    const currentElement = document.querySelector(`[data-stat-index="${index}"]`);
    if (currentElement) observer.observe(currentElement);

    return () => observer.disconnect();
  }, [stat, index, isVisible]);

  const formattedNumber = new Intl.NumberFormat().format(Math.floor(count)) + (count === parseFloat(stat.number.replace(/[^\d.]/g, '')) ? '' : '+');

  return (
    <div className="text-center group" data-stat-index={index}>
      <div className="text-4xl md:text-5xl font-black mb-3 flex items-center justify-center text-primary drop-shadow-lg transform group-hover:scale-110 transition-transform duration-500">
        {stat.icon}
        <span className="ml-2">{formattedNumber}</span>
      </div>
      <div className="text-lg font-semibold text-muted-foreground tracking-wide">{stat.label}</div>
    </div>
  );
}

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('hero');
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const setRef = (section: string) => (el: HTMLElement | null) => {
    sectionRefs.current[section] = el;
  };

  const opportunities = [
    {
      title: "Online Teaching Assistant",
      description: "Help students in underserved communities with their studies through virtual classrooms.",
      category: "Education",
      volunteers: 245,
      duration: "3-6 months"
    },
    {
      title: "Environmental Research",
      description: "Contribute to climate change research by analyzing data and creating reports.",
      category: "Environment",
      volunteers: 189,
      duration: "4-8 months"
    },
    {
      title: "Social Media Management",
      description: "Help non-profits amplify their message through strategic social media campaigns.",
      category: "Marketing",
      volunteers: 312,
      duration: "2-4 months"
    },
    {
      title: "Medical Translation",
      description: "Translate medical documents and help bridge language barriers in healthcare.",
      category: "Healthcare",
      volunteers: 156,
      duration: "Flexible"
    }
  ];

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop&crop=entropy",
      title: "Global Reach",
      description: "Connecting volunteers across 50+ countries"
    },
    {
      src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=400&fit=crop&crop=entropy",
      title: "Community Impact",
      description: "Over 10,000 successful projects completed"
    },
    {
      "src": "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=500&h=400&fit=crop&crop=entropy",
      "title": "Skill Development",
      "description": "Volunteers gain valuable experience"
    },
    {
      src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&h=400&fit=crop&crop=entropy",
      title: "Sustainable Change",
      description: "Creating lasting impact in communities"
    }
  ];

  const stats: Stat[] = [
    { number: "50K", label: "Active Volunteers", icon: <FaUsers className="text-2xl" /> },
    { number: "120", label: "Countries", icon: <FaGlobe className="text-2xl" /> },
    { number: "10K", label: "Projects Completed", icon: <FaAward className="text-2xl" /> },
    { number: "95", label: "Satisfaction Rate", icon: <FaHeart className="text-2xl" /> }
  ];

  return (
    <div className="flex flex-col">
      {/* Navigation Dots */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:flex flex-col space-y-3">
        {['hero', 'features', 'opportunities', 'gallery', 'about', 'services', 'stats', 'cta'].map((section) => (
          <button
            key={section}
            onClick={() => document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 border-2 border-transparent ${
              activeSection === section ? 'bg-primary scale-150 border-primary' : 'bg-muted hover:bg-accent/50'
            }`}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section id="hero" ref={setRef('hero')} className="min-h-screen bg-linear-to-br from-primary via-blue-500 to-secondary text-background relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(255,255,255,0.15)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.15)_0%,transparent_50%),radial-gradient(circle_at_40%_40%,rgba(255,255,255,0.1)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-background/20 rounded-full animate-pulse blur-xl"
              style={{
                width: `${20 + i * 10}px`,
                height: `${20 + i * 10}px`,
                top: `${20 + i * 20}%`,
                left: `${10 + i * 30}%`,
                animationDelay: `${i * 200}ms`
              }}
            />
          ))}
        </div>

        <div className="container-default relative z-10 min-h-screen flex items-center justify-center text-center px-4">
          <div className="max-w-6xl">
            <FadeIn delay={0.1}>
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight drop-shadow-2xl">
                Reshape{" "}
                <span className="bg-linear-to-r from-accent via-yellow-400 to-orange-400 bg-clip-text text-transparent drop-shadow-2xl">
                  Virtual
                </span>{" "}
                Volunteering
              </h1>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed max-w-3xl mx-auto opacity-95">
                GlobalHands connects dedicated volunteers with NGOs across the globe.
                Your skills. Their mission. A global impact.
              </p>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/explore"
                  className="group relative bg-background text-primary font-bold py-4 px-8 rounded-xl text-lg hover:bg-muted transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-3xl overflow-hidden border border-background/20"
                >
                  <span className="relative z-10">Find Opportunities</span>
                  <div className="absolute inset-0 bg-linear-to-r from-primary to-secondary opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                </Link>
                <Link
                  href="/about"
                  className="group border-2 border-background text-background font-bold py-4 px-8 rounded-xl text-lg hover:bg-background hover:text-primary transition-all duration-500 transform hover:scale-105 shadow-2xl"
                >
                  Learn More
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-background rounded-full flex justify-center items-start p-1">
            <div className="w-1 h-3 bg-background rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" ref={setRef('features')} className="py-20 bg-linear-to-b from-muted to-background">
        <div className="container-default">
          <FadeIn>
            <div className="text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 drop-shadow-sm">
                An Ecosystem Built for{" "}
                <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Impact
                </span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Discover how our platform revolutionizes virtual volunteering
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<FaBrain />}
              title="AI-Driven Matching"
              description="Intelligently matching you with opportunities based on your skills, interests, and availability."
              delay={0.1}
            />
            <FeatureCard
              icon={<FaGem />}
              title="Gamification & Rewards"
              description="Earn points, badges, and certifications. Climb the leaderboard and see your impact grow."
              delay={0.2}
            />
            <FeatureCard
              icon={<FaLeaf />}
              title="Micro-Volunteering"
              description="Contribute in short, skill-based tasks that fit your busy schedule. Anyone can make a difference."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Opportunities Section */}
      <section id="opportunities" ref={setRef('opportunities')} className="py-20 bg-background">
        <div className="container-default">
          <FadeIn>
            <div className="text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
                Featured{" "}
                <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Opportunities
                </span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Discover meaningful projects that match your passion and skills
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {opportunities.map((opp, index) => (
              <OpportunityCard
                key={index}
                {...opp}
                delay={0.1 + index * 0.1}
              />
            ))}
          </div>

          <FadeIn delay={0.4}>
            <div className="text-center mt-12">
              <Link
                href="/explore"
                className="group inline-flex items-center px-8 py-4 bg-linear-to-r from-primary to-secondary text-background rounded-xl text-lg font-bold hover:from-secondary hover:to-primary transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                View All Opportunities
                <FaRocket className="ml-2 text-sm group-hover:animate-bounce" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" ref={setRef('gallery')} className="py-20 bg-linear-to-b from-muted to-background">
        <div className="container-default">
          <FadeIn>
            <div className="text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
                Our{" "}
                <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Impact
                </span>{" "}
                Gallery
              </h2>
              <p className="text-xl text-muted-foreground">
                See the difference our community is making around the world
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 hover:text-white">
            {galleryItems.map((item, index) => (
              <GalleryImage 
                key={index}
                src={item.src}
                alt={item.title}
                title={item.title}
                description={item.description}
                delay={0.1 + index * 0.05}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" ref={setRef('about')} className="py-20 bg-background">
        <div className="container-default">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 drop-shadow-sm">
                  About{" "}
                  <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                    GlobalHands
                  </span>
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Founded in 2020, GlobalHands emerged from a simple belief: everyone has something valuable to contribute,
                  and technology can bridge the gap between passion and purpose.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  We've created a platform where skills meet needs, where volunteers find meaningful work,
                  and where organizations discover the talent they need to drive their missions forward.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/about"
                    className="group px-6 py-3 bg-linear-to-r from-primary to-secondary text-background rounded-lg hover:from-secondary hover:to-primary transition-all duration-500 font-bold text-base shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Our Story
                  </Link>
                  <Link
                    href="/contact"
                    className="group border-2 border-primary text-primary rounded-lg px-6 py-3 hover:bg-primary hover:text-background transition-all duration-500 font-bold text-base shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Get In Touch
                  </Link>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="relative bg-linear-to-br from-primary via-blue-500 to-secondary rounded-2xl p-8 text-background shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_70%)]"></div>
                <div className="relative">
                  <h3 className="text-2xl font-black mb-6 drop-shadow-md">Our Mission</h3>
                  <p className="text-base mb-6 leading-relaxed opacity-95">
                    To democratize volunteering by making it accessible, rewarding, and impactful for everyone,
                    regardless of location or schedule constraints.
                  </p>
                  <div className="flex items-center p-3 bg-background/10 rounded-xl">
                    <FaShieldAlt className="text-2xl mr-4 text-accent drop-shadow-md" />
                    <div>
                      <h4 className="font-bold text-lg">Verified & Secure</h4>
                      <p className="text-sm opacity-90">All partners are thoroughly vetted</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" ref={setRef('services')} className="py-20 bg-linear-to-b from-muted to-background">
        <div className="container-default">
          <FadeIn>
            <div className="text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
                Our{" "}
                <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Services
                </span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Comprehensive solutions for volunteers and organizations
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<FaUsers />}
              title="Volunteer Matching"
              description="Smart algorithms connect you with perfect opportunities based on your profile."
              delay={0.1}
            />
            <FeatureCard
              icon={<FaAward />}
              title="Certification"
              description="Earn verified certificates and build your professional portfolio."
              delay={0.2}
            />
            <FeatureCard
              icon={<FaChartLine />}
              title="Impact Tracking"
              description="Monitor your contribution and see the real difference you're making."
              delay={0.3}
            />
            <FeatureCard
              icon={<FaConnectdevelop />}
              title="Community Building"
              description="Connect with like-minded changemakers worldwide."
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" ref={setRef('stats')} className="py-20 relative overflow-hidden bg-linear-to-r from-primary via-blue-500 to-secondary text-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(255,255,255,0.1)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]"></div>
        <div className="container-default relative z-10">
          <FadeIn>
            <div className="text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-2xl">
                By The{" "}
                <span className="bg-linear-to-r from-accent via-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  Numbers
                </span>
              </h2>
              <p className="text-xl opacity-90">
                The impact of our global community in real numbers
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedStat key={index} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" ref={setRef('cta')} className="py-20 relative overflow-hidden bg-muted/50 text-foreground">
        <div className="absolute inset-0 bg-linear-to-br from-muted via-background/50 to-muted"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.05)_0%,transparent_70%)]"></div>
        <div className="container-default relative z-10 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-black mb-6 drop-shadow-lg">
              Ready to Make Your{" "}
              <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                Mark?
              </span>
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90 leading-relaxed">
              Join thousands of volunteers who are already creating change through GlobalHands
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/signup"
                className="group relative bg-linear-to-r from-primary to-secondary text-background font-bold py-4 px-8 rounded-xl text-lg hover:from-secondary hover:to-primary transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-2xl overflow-hidden"
              >
                <span className="relative z-10">Start Your Journey</span>
                <div className="absolute inset-0 bg-linear-to-r from-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Link>
              <Link
                href="/explore"
                className="group border-2 border-primary text-primary font-bold py-4 px-8 rounded-xl text-lg hover:bg-primary hover:text-background transition-all duration-500 transform hover:scale-105 shadow-xl"
              >
                Browse Opportunities
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}