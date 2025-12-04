"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { FaSignOutAlt } from "react-icons/fa";
import { Sparkles } from "lucide-react";
import { useAuth } from "@/lib/authStore";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Explore", href: "/explore" },
    { name: "Gallery", href: "/gallery" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    // { name: "Post", href: "/post" }
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getLinkClasses = (href: string) => {
    const isActive = pathname === href;
    return `px-4 py-2 text-sm font-medium rounded-full transition-all ${
      isActive
        ? "bg-emerald-600 text-white shadow-md"
        : "text-gray-600 hover:text-emerald-600 hover:bg-emerald-100/70"
    }`;
  };

  return (
    <motion.nav
      className={`sticky top-0 z-50 transition-all ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl shadow-md border-b border-gray-100"
          : "bg-white/30 backdrop-blur-lg"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div
            className="p-3 rounded-2xl bg-linear-to-br from-emerald-500 to-teal-600 shadow-md"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-6 h-6 text-white" />
          </motion.div>
          <span className="text-2xl font-extrabold tracking-tight">
            <span className="text-gray-800">Global</span>
            <span className="text-emerald-600">Hands</span>
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={getLinkClasses(link.href)}
            >
              {link.name}
            </Link>
          ))}

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4 ml-6">
            {user ? (
              <>
                {/* Post Opportunity */}
                <Link
                  href={user ? "/post" : "/login"}
                  className="flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 hover:shadow-lg transition shadow-md"
                >
                  <Sparkles className="w-5 h-5" />
                  Post
                </Link>

                {/* Avatar With Dropdown */}
                <div className="relative">
                  <motion.div
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-3 px-4 py-2 bg-white/70 border border-emerald-300 rounded-full shadow-sm cursor-pointer hover:shadow-md transition"
                    whileHover={{ scale: 1.03 }}
                  >
                    <div className="relative">
                      <img
                        src={`https://api.dicebear.com/7.x/notionists/svg?seed=${user.name}`}
                        alt="avatar"
                        className="w-11 h-11 rounded-full shadow ring-2 ring-emerald-300"
                      />

                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white"></span>
                    </div>

                    <div className="hidden lg:block">
                      <p className="font-semibold text-gray-800 text-sm">
                        {user.name}
                      </p>
                      <p className="text-xs text-emerald-600">Volunteer</p>
                    </div>
                  </motion.div>

                  {/* DROPDOWN MENU */}
                  <AnimatePresence>
                    {showUserMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border border-gray-100 p-3"
                      >
                        <Link
                          href="/profile"
                          className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700"
                        >
                          Profile
                        </Link>
                        <button
                          onClick={logout}
                          className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2 bg-rose-500 text-white font-semibold rounded-lg hover:bg-rose-600"
                        >
                          <FaSignOutAlt />
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-7 py-3 border border-gray-300 rounded-full text-gray-700 hover:bg-emerald-100 hover:border-emerald-500 hover:text-emerald-600 transition"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-7 py-3 bg-emerald-600 rounded-full text-white font-semibold hover:bg-emerald-700 shadow-md"
                >
                  Join Free
                </Link>
              </>
            )}
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-3 rounded-xl hover:bg-gray-100 transition"
        >
          {isOpen ? (
            <HiX className="w-7 h-7" />
          ) : (
            <HiMenu className="w-7 h-7" />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white shadow-xl border-t border-gray-200 px-6 py-8 space-y-5"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block py-4 text-lg text-center rounded-xl ${
                  pathname === link.href
                    ? "bg-emerald-600 text-white"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Auth for mobile */}
            <div className="pt-6 border-t border-gray-200 space-y-4">
              {user ? (
                <>
                  <img
                    src={`https://api.dicebear.com/7.x/notionists/svg?seed=${user.name}`}
                    className="w-24 h-24 mx-auto rounded-full shadow-lg ring-4 ring-emerald-300"
                  />
                  <p className="text-center text-xl font-semibold">
                    {user.name}
                  </p>

                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="w-full py-4 bg-rose-500 text-white font-semibold rounded-xl hover:bg-rose-600"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="block text-center py-4 border border-gray-300 rounded-xl"
                  >
                    Login
                  </Link>

                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="block text-center py-4 bg-emerald-600 text-white rounded-xl shadow"
                  >
                    Join GlobalHands
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
