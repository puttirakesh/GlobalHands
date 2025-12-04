// app/signup/page.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { Loader2, CheckCircle, XCircle, Sparkles } from "lucide-react";
// @ts-ignore: no type declarations for canvas-confetti
import confetti from "canvas-confetti";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const router = useRouter();

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#10b981", "#14b8a6", "#06b6d4", "#0ea5e9", "#8b5cf6"],
    });
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setStatus(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name")?.toString().trim(),
      email: formData.get("email")?.toString().toLowerCase().trim(),
      password: formData.get("password")?.toString(),
    };

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (result.success) {
        setStatus({ type: "success", message: "Welcome to GlobalHands! Redirecting to login..." });
        triggerConfetti();
        e.currentTarget.reset();

        // Redirect to login with success param
        setTimeout(() => {
          router.push("/login?signup=success");
        }, 2200);
      } else {
        setStatus({ type: "error", message: result.message || "Something went wrong" });
      }
    } catch (err) {
      setStatus({ type: "error", message: "No connection. Please check your internet." });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center py-12 px-4 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 -left-40 w-96 h-96 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 -right-40 w-96 h-96 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-40 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="bg-white/90 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/30 p-8 md:p-10">
          {/* Logo & Tagline */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              className="flex justify-center mb-4"
            >
              <div className="p-4 bg-linear-to-br from-emerald-500 to-teal-600 rounded-3xl shadow-xl">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            <h1 className="text-5xl font-black bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              GlobalHands
            </h1>
            <p className="text-gray-600 mt-3 text-lg font-medium">Be the change. One click at a time.</p>
          </div>

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-3">Join the Movement</h2>
          <p className="text-center text-gray-500 mb-8">Create your free account in seconds</p>

          {/* Success/Error Message */}
          {status && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-center gap-3 p-5 rounded-2xl mb-8 font-medium text-lg shadow-md ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-700 border-2 border-emerald-200"
                  : "bg-red-50 text-red-700 border-2 border-red-200"
              }`}
            >
              {status.type === "success" ? <CheckCircle className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
              <span>{status.message}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
              <input
                name="name"
                type="text"
                required
                disabled={isLoading}
                className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none text-gray-800 font-medium placeholder-gray-400"
                placeholder="teddy bear"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input
                name="email"
                type="email"
                required
                disabled={isLoading}
                className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none text-gray-800 font-medium placeholder-gray-400"
                placeholder="teddy@globalhands.org"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <input
                name="password"
                type="password"
                required
                minLength={6}
                disabled={isLoading}
                className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all outline-none text-gray-800 font-medium placeholder-gray-400"
                placeholder="••••••••"
              />
              <p className="text-xs text-gray-500 mt-2 ml-1">At least 6 characters required</p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-linear-to-r from-emerald-500 to-teal-600 text-white font-black text-xl py-5 rounded-2xl hover:from-emerald-600 hover:to-teal-700 transform hover:scale-[1.02] transition-all duration-300 shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Creating Your Account...
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6 group-hover:animate-pulse" />
                  Join GlobalHands Now
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-gray-600 text-lg">
              Already making an impact?{" "}
              <Link
                href="/login"
                className="font-bold text-emerald-600 hover:text-emerald-700 underline underline-offset-4 hover:underline-offset-8 transition-all"
              >
                Log in here
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}