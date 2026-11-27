"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiAward, FiClock, FiLayers, FiUsers } from "react-icons/fi";
import { CountUp } from "./ScrollAnimations";
import { stats } from "@/lib/data";

// One icon per stat, in the same order as `stats` in data.js.
const icons = [FiClock, FiLayers, FiUsers, FiAward];

function StatCard({ stat, index, Icon }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
      className="group relative flex flex-col items-center px-4 py-8 text-center transition-colors duration-300 hover:bg-accent-tint/60 sm:py-10"
    >
      <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-tint text-accent transition-transform duration-300 group-hover:-translate-y-0.5">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <div className="font-display text-4xl font-bold tabular-nums text-ink sm:text-5xl">
        <CountUp
          end={stat.value}
          suffix={stat.suffix}
          delay={index * 0.1}
          duration={2}
        />
      </div>

      <p className="mt-2 flex-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:text-xs">
        {stat.label}
      </p>

      {/* Accent bar that grows on hover */}
      <span className="mt-5 h-0.5 w-8 rounded-full bg-accent/60 transition-all duration-300 group-hover:w-14 group-hover:bg-accent" />
    </motion.div>
  );
}

export default function Stats() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="grid grid-cols-2 divide-line max-md:[&>*:nth-child(n+3)]:border-t max-md:[&>*:nth-child(even)]:border-l max-md:[&>*:nth-child(n+3)]:border-line md:grid-cols-4 md:divide-x">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              Icon={icons[index % icons.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
