"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";
import { GoLinkExternal } from "react-icons/go";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const badges = [
  { text: "Track Cluster Health", style: "top-16 left-1/2 -translate-x-1/2" },
  { text: "Optimize Costs", style: "top-1/5 lg:top-1/4 left-6 lg:left-16" },
  { text: "Detect Job Failures", style: "top-1/5 right-6" },
  { text: "Real-Time Alerts", style: "bottom-30 lg:bottom-1/3 left-6" },
  {
    text: "Custom Dashboards",
    style: "bottom-30 right-6 lg:bottom-1/4 lg:right-16",
  },
  {
    text: "Seamless API Integration",
    style: "bottom-14 left-1/2 -translate-x-1/2",
  },
];

const SubHero = () => {
  const router = useRouter();
  return (
    <section className="relative w-full flex mb-16 items-center justify-center">
      <motion.main
        className="relative min-h-[550px] w-full max-w-[800px] flex items-center justify-center bg-white overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }} // 40% of the section should be visible
        transition={{ staggerChildren: 0.15 }}
        variants={{
          hidden: {},
          visible: {},
        }}
      >
        {/* Background Grid */}
        <div className="absolute z-[0] w-full h-full rounded-2xl overflow-hidden">
          <div className="absolute z-2 left-0 top-0 w-full h-full radial-blur"></div>
          <div className="mx-auto w-full">
            <Image
              src="/assets/bgs/transparent-grid.png"
              className="object-cover scale-100 opacity-30"
              alt="DbMon Logo"
              fill
            />
          </div>
        </div>

        {/* Floating Badges */}
        {badges.map((badge, index) => (
          <motion.div
            key={index}
            className={`absolute px-4 py-1 rounded-full bg-gradient-to-b from-blue-50 via-white to-white text-xs md:text-sm shadow border border-gray-200 text-black font-medium ${badge.style}`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8, scale: 1.05 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            {badge.text}
          </motion.div>
        ))}

        {/* Main Content */}
        <motion.div
          className="z-10 text-center px-6 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            More than just a <br />
            <span className="text-black">Monitoring tool</span>
          </motion.h1>

          <motion.p
            className="mt-2 lg:mt-4 text-sm md:text-base text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Gain real-time visibility into your Databricks jobs, clusters, and
            cost drivers. Optimize performance, reduce inefficiencies, and scale
            confidently with actionable insights.
          </motion.p>

          <motion.div
            className="mt-2 md:mt-4 lg:mt-6 flex justify-center gap-4"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Button
              variant="default"
              size="lg"
              className="mt-2 rounded-xl max-w-[300px] text-lg gap-4"
              onClick={() => router.push("/solutions")}
            >
              Know more <GoLinkExternal className="w-5 h-5" />
            </Button>
          </motion.div>
        </motion.div>
      </motion.main>
    </section>
  );
};

export default SubHero;
