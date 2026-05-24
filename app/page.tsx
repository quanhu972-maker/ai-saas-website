"use client";
import { motion } from "framer-motion";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold">AI Studio</h1>

        <button className="bg-white text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition">
          Get Started
        </button>
      </nav>

      {/* Hero */}
      <motion.section
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h1 className="text-6xl md:text-8xl font-bold max-w-5xl leading-tight">
          Build AI Websites Faster Than Ever
        </h1>

        <p className="text-gray-400 text-xl mt-8 max-w-2xl">
          Modern AI SaaS platform built with Next.js and Tailwind CSS.
        </p>

        <div className="flex gap-4 mt-10">

  <motion.button
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.95 }}
    className="bg-white text-black px-8 py-4 rounded-2xl font-semibold"
  >
    Start Free
  </motion.button>

  <button className="border border-white/20 px-8 py-4 rounded-2xl hover:bg-white/10 transition">
    Live Demo
  </button>

</div>
  </motion.section>
  {/* Features */}
<section className="grid md:grid-cols-3 gap-6 px-8 pb-24">

  <div className="border border-white/10 p-8 rounded-3xl bg-white/5">
    <h3 className="text-2xl font-bold mb-4">
      AI Automation
    </h3>

    <p className="text-gray-400">
      Automate repetitive business workflows with AI.
    </p>
  </div>

  <div className="border border-white/10 p-8 rounded-3xl bg-white/5">
    <h3 className="text-2xl font-bold mb-4">
      AI Chatbot
    </h3>

    <p className="text-gray-400">
      Create intelligent customer support experiences.
    </p>
  </div>

  <div className="border border-white/10 p-8 rounded-3xl bg-white/5">
    <h3 className="text-2xl font-bold mb-4">
      Fast Deployment
    </h3>

    <p className="text-gray-400">
      Launch your SaaS product globally in minutes.
    </p>
  </div>

</section>
    </main>
  );
}