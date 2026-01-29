"use client";

import { motion } from "framer-motion";
import { Heart, Camera, Sparkles, Coffee, Utensils, Mail, Instagram, Twitter } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFF0F5] text-slate-800 font-sans selection:bg-pink-200">
      {/* Navigation / Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tight text-pink-500">Kathrine.Ho</span>
          <div className="flex gap-4">
            <button className="p-2 hover:bg-pink-100 rounded-full transition-colors text-pink-500">
              <Instagram size={20} />
            </button>
            <button className="p-2 hover:bg-sky-100 rounded-full transition-colors text-sky-500">
              <Twitter size={20} />
            </button>
            <button className="p-2 hover:bg-violet-100 rounded-full transition-colors text-violet-500">
              <Mail size={20} />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">
        {/* Hero Section */}
        <motion.section 
          initial="initial"
          animate="animate"
          variants={stagger}
          className="mb-24 text-center sm:text-left"
        >
          <motion.div variants={fadeIn} className="inline-block px-4 py-1.5 mb-6 rounded-full bg-yellow-100 text-yellow-700 font-medium text-sm border border-yellow-200 rotate-2 hover:rotate-0 transition-transform cursor-default">
            ✨ Welcome to my universe
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-6 text-slate-900">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">Kathrine Ho</span>
          </motion.h1>
          
          <motion.p variants={fadeIn} className="text-xl sm:text-2xl text-slate-600 mb-8 max-w-2xl leading-relaxed">
            生活艺术家 (Life Artist) <span className="mx-2">·</span> <span className="text-pink-500 font-semibold">ENFJ</span> <span className="mx-2">·</span> Dopamine Chaser
            <br />
            <span className="text-base mt-2 block opacity-80">
              Capturing the cute, chaotic, and colorful moments of daily existence.
            </span>
          </motion.p>

          <motion.div variants={fadeIn} className="flex flex-wrap gap-4 justify-center sm:justify-start">
            <Tag icon={<Camera size={16} />} text="Photography" color="bg-rose-100 text-rose-700 border-rose-200" />
            <Tag icon={<Sparkles size={16} />} text="Vibe Coding" color="bg-purple-100 text-purple-700 border-purple-200" />
            <Tag icon={<Coffee size={16} />} text="Café Hopping" color="bg-orange-100 text-orange-700 border-orange-200" />
            <Tag icon={<Utensils size={16} />} text="Cooking" color="bg-teal-100 text-teal-700 border-teal-200" />
          </motion.div>
        </motion.section>

        {/* Daily Moments (Masonry Grid) */}
        <section className="mb-24">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-3xl font-bold text-slate-800">Daily Moments</h2>
            <Heart className="text-red-400 fill-red-400 animate-pulse" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[200px]">
            {/* Photo 1 */}
            <motion.div 
              whileHover={{ scale: 1.02, rotate: 1 }}
              className="row-span-2 relative rounded-3xl overflow-hidden shadow-lg group"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-medium">Sunset walk 🌅</p>
              </div>
              <div className="w-full h-full bg-rose-200 animate-pulse" /> 
              <Image 
                src="https://images.unsplash.com/photo-1528696892704-5e1122852276?auto=format&fit=crop&q=80&w=800"
                alt="Sunset"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Photo 2 */}
            <motion.div 
              whileHover={{ scale: 1.02, rotate: -1 }}
              className="relative rounded-3xl overflow-hidden shadow-lg group"
            >
               <div className="w-full h-full bg-sky-200 animate-pulse" />
               <Image 
                src="https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&q=80&w=800"
                alt="Cat"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Photo 3 */}
            <motion.div 
              whileHover={{ scale: 1.02, rotate: 1 }}
              className="row-span-2 relative rounded-3xl overflow-hidden shadow-lg group"
            >
               <div className="w-full h-full bg-violet-200 animate-pulse" />
               <Image 
                src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=800"
                alt="Nature"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Photo 4 */}
            <motion.div 
              whileHover={{ scale: 1.02, rotate: -1 }}
              className="relative rounded-3xl overflow-hidden shadow-lg group bg-yellow-100 flex items-center justify-center p-6"
            >
              <p className="text-center font-handwriting text-xl text-yellow-800">
                "Be the energy you want to attract ✨"
              </p>
            </motion.div>

             {/* Photo 5 */}
             <motion.div 
              whileHover={{ scale: 1.02, rotate: 1 }}
              className="relative rounded-3xl overflow-hidden shadow-lg group"
            >
               <div className="w-full h-full bg-teal-200 animate-pulse" />
               <Image 
                src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800"
                alt="Mountains"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* Thoughts / Mind Palace */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-3xl font-bold text-slate-800">Mind Palace</h2>
            <Sparkles className="text-yellow-400 fill-yellow-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ThoughtCard 
              title="Why Dopamine Dressing Works"
              date="Jan 28, 2026"
              preview="Wearing bright colors actually changes my mood. Today I wore neon green socks and felt invincible."
              color="bg-lime-100 hover:bg-lime-200 border-lime-200"
            />
            <ThoughtCard 
              title="Coding as a Creative Outlet"
              date="Jan 25, 2026"
              preview="Code isn't just logic; it's poetry that does things. Building this site feels like painting."
              color="bg-sky-100 hover:bg-sky-200 border-sky-200"
            />
            <ThoughtCard 
              title="The Joy of Small Things"
              date="Jan 20, 2026"
              preview="A perfect cup of coffee, the smell of rain, a new sticker on my laptop. Collecting happiness."
              color="bg-pink-100 hover:bg-pink-200 border-pink-200"
            />
          </div>
        </section>
      </main>

      <footer className="py-12 text-center text-slate-500 text-sm bg-white/50 backdrop-blur-sm border-t border-pink-100">
        <p>Designed with 💖 by Kathrine Ho using Trae</p>
      </footer>
    </div>
  );
}

function Tag({ icon, text, color }: { icon: React.ReactNode, text: string, color: string }) {
  return (
    <div className={cn("flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-transform hover:-translate-y-1", color)}>
      {icon}
      <span>{text}</span>
    </div>
  );
}

function ThoughtCard({ title, date, preview, color }: { title: string, date: string, preview: string, color: string }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={cn("p-6 rounded-3xl border cursor-pointer transition-colors", color)}
    >
      <span className="text-xs font-semibold opacity-60 uppercase tracking-wider">{date}</span>
      <h3 className="text-xl font-bold mt-2 mb-3 text-slate-800">{title}</h3>
      <p className="text-slate-700 leading-relaxed">{preview}</p>
    </motion.div>
  );
}
