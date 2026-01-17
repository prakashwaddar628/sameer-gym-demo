"use client";

import Link from "next/link";
import { Dumbbell, Clock, MapPin, Star, CheckCircle, Zap } from "lucide-react";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-lime-500 selection:text-black">
      {/* Navbar */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto absolute top-0 left-0 right-0 z-50">
        <div className="text-2xl font-black italic tracking-tighter uppercase flex items-center gap-1">
          <Dumbbell className="text-lime-400 -rotate-45" size={32} />
          Sameer's<span className="text-lime-400">ULTIMATE</span>
        </div>
        <Link
          href="https://wa.me/919999999999"
          className="hidden md:block bg-lime-400 text-black px-8 py-3 rounded-none skew-x-[-12deg] font-black uppercase hover:bg-white transition-colors"
        >
          <span className="block skew-x-[12deg]">Join Now</span>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30 z-10" />
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop"
            alt="Gym Background"
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-20 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.div
            variants={itemVariants}
            className="inline-block border border-lime-400/50 text-lime-400 px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-md"
          >
            The #1 Unisex Gym in Karwar
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-9xl font-black italic uppercase leading-[0.9] mb-8"
          >
            Build Your <br />{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-green-600">
              Legacy.
            </span>
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-gray-300 text-xl md:text-2xl max-w-2xl mx-auto mb-10 font-light"
          >
            Premium Equipment. Expert Trainers. No Excuses.
            <span className="block text-lime-400 font-bold mt-2">
              Open 5:00 AM - 10:00 PM
            </span>
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-lime-400 text-black text-xl px-10 py-4 font-black uppercase tracking-wider hover:bg-white transition-all skew-x-[-12deg]"
          >
            <span className="block skew-x-[12deg]">Start Free Trial</span>
          </motion.button>
        </motion.div>
      </section>

      {/* Facilities Grid */}
      <section className="py-24 px-4 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase italic">
              Why Choose <span className="text-lime-400">Ultimate?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Advanced Cardio",
                icon: Zap,
                desc: "Latest treadmills & ellipticals",
              },
              {
                title: "Heavy Weights",
                icon: Dumbbell,
                desc: "Olympic lifting zone & dumbbells",
              },
              {
                title: "Unisex Friendly",
                icon: CheckCircle,
                desc: "Safe, respectful environment for all",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-zinc-900 p-8 border-b-4 border-lime-400 hover:bg-zinc-800 transition-colors group"
              >
                <item.icon className="w-12 h-12 text-lime-400 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold uppercase mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans (Crucial for Gyms) */}
      <section className="py-24 px-4 bg-black border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black uppercase italic text-center mb-16">
            Membership <span className="text-lime-400">Plans</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Monthly */}
            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 opacity-70 hover:opacity-100 transition-all">
              <h3 className="text-xl font-bold text-gray-400 uppercase">
                Monthly
              </h3>
              <div className="text-4xl font-black mt-4 mb-6">
                ₹1,500
                <span className="text-lg font-normal text-gray-500">/mo</span>
              </div>
              <ul className="space-y-3 text-gray-400 mb-8">
                <li className="flex gap-2">
                  <CheckCircle size={18} className="text-lime-400" /> Full Gym
                  Access
                </li>
                <li className="flex gap-2">
                  <CheckCircle size={18} className="text-lime-400" /> Cardio
                  Section
                </li>
              </ul>
              <button className="w-full border border-gray-600 py-3 font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all">
                Select
              </button>
            </div>

            {/* Yearly - Highlighted */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-zinc-900 p-8 rounded-2xl border-2 border-lime-400 relative"
            >
              <div className="absolute top-0 right-0 bg-lime-400 text-black text-xs font-bold px-3 py-1 uppercase rounded-bl-lg">
                Best Value
              </div>
              <h3 className="text-xl font-bold text-white uppercase">Yearly</h3>
              <div className="text-5xl font-black mt-4 mb-6 text-lime-400">
                ₹8,000
                <span className="text-lg font-normal text-gray-500 text-white">
                  /yr
                </span>
              </div>
              <ul className="space-y-3 text-gray-300 mb-8">
                <li className="flex gap-2">
                  <CheckCircle size={18} className="text-lime-400" /> All Access
                </li>
                <li className="flex gap-2">
                  <CheckCircle size={18} className="text-lime-400" /> Personal
                  Trainer Session
                </li>
                <li className="flex gap-2">
                  <CheckCircle size={18} className="text-lime-400" /> Diet Chart
                </li>
              </ul>
              <button className="w-full bg-lime-400 text-black py-3 font-bold uppercase tracking-wider hover:bg-white transition-all shadow-[0_0_20px_rgba(190,242,100,0.4)]">
                Join Now
              </button>
            </motion.div>

            {/* Quarterly */}
            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 opacity-70 hover:opacity-100 transition-all">
              <h3 className="text-xl font-bold text-gray-400 uppercase">
                Quarterly
              </h3>
              <div className="text-4xl font-black mt-4 mb-6">
                ₹4,000
                <span className="text-lg font-normal text-gray-500">/3mo</span>
              </div>
              <ul className="space-y-3 text-gray-400 mb-8">
                <li className="flex gap-2">
                  <CheckCircle size={18} className="text-lime-400" /> Full Gym
                  Access
                </li>
                <li className="flex gap-2">
                  <CheckCircle size={18} className="text-lime-400" /> Locker
                  Access
                </li>
              </ul>
              <button className="w-full border border-gray-600 py-3 font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all">
                Select
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section (Laxpra Integration) */}
      <section className="py-24 px-4 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-1 text-lime-400 mb-6">
            <Star className="fill-current w-6 h-6" />
            <Star className="fill-current w-6 h-6" />
            <Star className="fill-current w-6 h-6" />
            <Star className="fill-current w-6 h-6" />
            <Star className="fill-current w-6 h-6" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase italic mb-12">
            Member{" "}
            <span className="text-lime-400 stroke-text">Transformation</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6 text-left mb-12">
            <div className="bg-zinc-900/50 p-8 border border-zinc-800 backdrop-blur-sm">
              <p className="text-gray-300 mb-6 italic text-lg">
                "Lost 10kgs in 3 months. The trainers at Ultimate actually care
                about your form. Best gym in Karwar."
              </p>
              <div className="font-bold text-white uppercase tracking-wider">
                - Rahul S.
              </div>
            </div>
            <div className="bg-zinc-900/50 p-8 border border-zinc-800 backdrop-blur-sm">
              <p className="text-gray-300 mb-6 italic text-lg">
                "Safe environment for women and great equipment. I love the
                evening zumba classes too!"
              </p>
              <div className="font-bold text-white uppercase tracking-wider">
                - Priya M.
              </div>
            </div>
          </div>

          <button className="text-lime-400 border border-lime-400/30 px-8 py-3 uppercase tracking-widest text-sm hover:bg-lime-400/10 transition-colors">
            Write a Review
          </button>
          <p className="text-gray-600 text-xs mt-4 uppercase">
            Powered by Laxpra Reviews
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-zinc-900 text-center text-gray-500">
        <div className="flex justify-center items-center gap-2 mb-4">
          <MapPin size={20} className="text-lime-400" />
          <span>Main Road, Karwar, Karnataka</span>
        </div>
        <p>© 2026 Sameer's Ultimate Fitness. All rights reserved.</p>
      </footer>
    </div>
  );
}
