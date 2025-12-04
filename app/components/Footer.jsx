// app/components/Footer.jsx
import Link from "next/link";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaGlobe, FaHeart, FaShieldAlt, FaHandshake } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted text-muted-foreground pt-16 pb-8 border-t border-border">
      
      {/* Main Footer Content */}
      <div className="container-default py-12">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="p-2 bg-linear-to-br from-primary to-secondary rounded-lg mr-3 shadow-md">
                <FaGlobe className="text-background text-xl" />
              </div>
              <Link href="/" className="text-2xl font-bold text-foreground hover:text-primary transition-colors duration-300">
                Global<span className="text-primary">Hands</span>
              </Link>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed max-w-md text-sm">
              Connecting passionate individuals with meaningful global opportunities. 
              Together, we create positive change through volunteering and internships worldwide.
            </p>
            <div className="flex items-center text-xs text-muted-foreground">
              <FaHeart className="text-destructive mr-2" />
              <span>Making a difference since 2020</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold text-foreground mb-6 flex items-center">
              <FaHandshake className="mr-2 text-primary" />
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/about", label: "About Us" },
                { href: "/explore", label: "Opportunities" },
                { href: "/success-stories", label: "Success Stories" },
                { href: "/partners", label: "Our Partners" },
                { href: "/contact", label: "Contact" }
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="hover:text-primary transition-colors duration-300 group flex items-center text-sm"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opportunities */}
          <div>
            <h3 className="text-base font-semibold text-foreground mb-6">Opportunities</h3>
            <ul className="space-y-2">
              {[
                { href: "/explore?type=volunteering", label: "Volunteering" },
                { href: "/explore?type=internship", label: "Internships" },
                { href: "/explore?category=environment", label: "Environment" },
                { href: "/explore?category=education", label: "Education" },
                { href: "/explore?category=healthcare", label: "Healthcare" }
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="text-base font-semibold text-foreground mb-6 flex items-center">
              <FaShieldAlt className="mr-2 text-primary" />
              Legal & Support
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Service" },
                { href: "/cookies", label: "Cookie Policy" },
                { href: "/faq", label: "FAQ" },
                { href: "/support", label: "Get Help" }
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-base font-semibold text-foreground mb-6">Connect With Us</h3>
            
            {/* Newsletter Signup */}
            <div className="mb-6">
              <p className="text-xs text-muted-foreground mb-3">Stay updated with opportunities</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-input border border-input rounded-l-lg focus:outline-none focus:border-primary text-xs placeholder:text-muted-foreground"
                />
                <button className="bg-primary hover:bg-primary/90 px-4 py-2 rounded-r-lg text-background font-medium text-xs transition-colors duration-300">
                  Join
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-xs text-muted-foreground mb-3">Follow our journey</p>
              <div className="flex space-x-2">
                {[
                  { icon: FaFacebook, href: "#", color: "hover:text-blue-500" },
                  { icon: FaTwitter, href: "#", color: "hover:text-blue-400" },
                  { icon: FaLinkedin, href: "#", color: "hover:text-blue-600" },
                  { icon: FaInstagram, href: "#", color: "hover:text-pink-500" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`p-2 rounded-lg ${social.color} transition-all duration-300 hover:bg-accent hover:transform hover:-translate-y-0.5 shadow-sm`}
                    aria-label={`Follow us on ${social.icon.name.replace('Fa', '')}`}
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container-default py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-muted-foreground text-xs">
              <p>&copy; {currentYear} GlobalHands. All rights reserved. Made with ❤️ for a better world.</p>
            </div>
            
            <div className="flex items-center space-x-6 text-xs text-muted-foreground">
              <span>Trusted by 10,000+ volunteers worldwide</span>
              <div className="flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-input py-4">
        <div className="container-default">
          <div className="flex flex-wrap justify-center items-center gap-6 text-xs text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Verified Partners</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Global Reach</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Impact Certified</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}