"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

import {
  ArrowLeft,
  Bell,
  Construction,
  Mail,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: 0.08 * i, duration: 0.6, ease: "easeOut" },
  }),
};


const floaty: Variants = {
  initial: { y: 0 },
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3.6,
      repeat: Infinity,
      ease: "easeInOut", // ✅ if your framer-motion version supports string easing
    },
  },
};


export default function UnderConstructionPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Background: gradient + grid + blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,rgba(249,115,22,0.25),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_20%_80%,rgba(59,130,246,0.18),transparent_60%)]" />
        <div className="absolute inset-0 opacity-25 bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)]" />
      </div>

      {/* Floating sparkles */}
      <motion.div
        className="pointer-events-none absolute left-8 top-14 opacity-70"
        variants={floaty}
        initial="initial"
        animate="animate"
      >
        <Sparkles className="h-6 w-6 text-orange-400" />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute right-10 top-24 opacity-60"
        variants={floaty}
        initial="initial"
        animate="animate"
        style={{ animationDelay: "0.6s" } as any}
      >
        <Zap className="h-6 w-6 text-blue-400" />
      </motion.div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2">
          {/* Left: content */}
          <div>
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur"
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={0}
            >
              <Construction className="h-4 w-4 text-orange-400" />
              <span>We’re building something awesome 🚧</span>
            </motion.div>

            <motion.h1
              className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={1}
            >
              This page is{" "}
              <span className="bg-linear-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                under construction
              </span>
              .
            </motion.h1>

            <motion.p
              className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={2}
            >
              We’re polishing the design, improving performance, and adding a few
              delightful touches ✨. Check back soon — it’ll be worth it.
            </motion.p>

            {/* Feature chips */}
            <motion.div
              className="mt-6 flex flex-wrap gap-3"
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={3}
            >
              <Chip icon={<Wrench className="h-4 w-4" />} label="Fast + smooth" />
              <Chip icon={<Sparkles className="h-4 w-4" />} label="Modern UI" />
              <Chip icon={<Zap className="h-4 w-4" />} label="New features" />
              <Chip label="Bangla-ready 🇧🇩" />
            </motion.div>

            {/* Actions */}
            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={4}
            >
              <Link
                href="/"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-white/10 transition hover:-translate-y-px hover:shadow-white/20"
              >
                <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-0.5" />
                Back to Home
              </Link>

              <button
                onClick={() => alert("✅ Subscribed! (Hook this to your API)")}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
              >
                <Bell className="h-4 w-4 text-orange-300" />
                Notify me
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-transparent px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/5"
              >
                <Mail className="h-4 w-4" />
                Contact
              </Link>
            </motion.div>

            <motion.p
              className="mt-5 text-xs text-white/50"
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={5}
            >
              Tip: You can route unfinished pages to this screen while developing.
            </motion.p>
          </div>

          {/* Right: animated card / progress */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              {/* Top glow */}
              <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-500/15">
                    <Construction className="h-6 w-6 text-orange-300" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Build status</p>
                    <p className="text-xs text-white/60">UI polish in progress…</p>
                  </div>
                </div>

                <motion.div
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                >
                  Live updates
                </motion.div>
              </div>

              {/* Animated progress */}
              <div className="mt-6 space-y-2">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>Progress</span>
                  <span>72%</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full w-[72%] rounded-full bg-linear-to-r from-orange-400 to-amber-300"
                    initial={{ width: "0%" }}
                    animate={{ width: "72%" }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* Animated checklist */}
              <div className="mt-6 grid gap-3">
                <Task done label="Layout + responsive" />
                <Task done label="Animation + micro-interactions" />
                <Task done={false} label="Final content + SEO polish" />
              </div>

              {/* Cute footer */}
              <div className="mt-7 flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                <p className="text-xs text-white/60">
                  ETA: soon™ 😄 (no promises, just vibes)
                </p>
                <motion.div
                  className="text-xs text-white/70"
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                >
                  🚀
                </motion.div>
              </div>
            </div>

            {/* Floating mini-cards */}
            <motion.div
              className="absolute -left-3 -top-6 hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/70 backdrop-blur md:block"
              animate={{ y: [0, -8, 0], rotate: [0, -1, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              ✨ New UI components
            </motion.div>

            <motion.div
              className="absolute -bottom-6 right-4 hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/70 backdrop-blur md:block"
              animate={{ y: [0, 8, 0], rotate: [0, 1, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              🛠️ Bug fixes & speed
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Chip({
  icon,
  label,
}: {
  icon?: React.ReactNode;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80">
      {icon ? <span className="text-white/80">{icon}</span> : null}
      {label}
    </span>
  );
}

function Task({ done, label }: { done: boolean; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <span
        className={[
          "grid h-8 w-8 place-items-center rounded-xl border",
          done
            ? "border-orange-400/30 bg-orange-400/15 text-orange-200"
            : "border-white/10 bg-white/5 text-white/60",
        ].join(" ")}
        aria-hidden
      >
        {done ? "✅" : "⏳"}
      </span>
      <div className="flex-1">
        <p className="text-sm font-semibold">{label}</p>
        <p className="text-xs text-white/60">
          {done ? "Done" : "Working on it…"}
        </p>
      </div>
    </div>
  );
}
