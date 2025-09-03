"use client";

import React from "react";
import SoloCard from "../components/cards/SoloCard";
import { SiDatabricks } from "react-icons/si";
import {
  MdShowChart,
  MdAccessTime,
  MdMemory,
  MdSecurity,
  MdStorage,
  MdComputer,
} from "react-icons/md";
import { RiShutDownLine } from "react-icons/ri";
import { FaKey, FaUsersCog, FaRegFileAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const Page = () => {
  const data = [
    {
      icon: <SiDatabricks className="w-6 h-6 text-red-500" />,
      title: "Databricks Monitoring",
      info: "Monitor jobs, clusters, and queries with real-time alerts to prevent disruptions and optimize usage.",
    },
    {
      icon: <MdShowChart className="w-6 h-6 text-green-500" />,
      title: "Cost Analysis",
      info: "Track and visualize cost drivers across your Databricks workloads to control and forecast spending.",
    },
    {
      icon: <MdAccessTime className="w-6 h-6 text-blue-500" />,
      title: "Realtime Monitoring",
      info: "Get live updates on job execution, errors, and system metrics as they happen.",
    },
    {
      icon: <MdMemory className="w-6 h-6 text-yellow-500" />,
      title: "Compute Usage",
      info: "Track CPU and memory utilization across clusters to detect bottlenecks and over-provisioning.",
    },
    {
      icon: <MdSecurity className="w-6 h-6 text-pink-500" />,
      title: "Authentication",
      info: "Monitor authentication events and get alerts for unauthorized access attempts or anomalies.",
    },
    {
      icon: <MdStorage className="w-6 h-6 text-indigo-500" />,
      title: "Catalogs & Metadata",
      info: "Audit access and changes to data catalogs and lineage to maintain data governance.",
    },
    {
      icon: <MdComputer className="w-6 h-6 text-cyan-500" />,
      title: "Operating System Metrics",
      info: "Keep track of system-level health like disk I/O, memory, and background processes.",
    },
    {
      icon: <RiShutDownLine className="w-6 h-6 text-red-400" />,
      title: "Auto Termination",
      info: "Ensure unused clusters are auto-terminated to reduce costs and improve security.",
    },
    {
      icon: <FaUsersCog className="w-6 h-6 text-purple-500" />,
      title: "Permissions Monitoring",
      info: "Track user role changes and permission escalations across workspaces and notebooks.",
    },
    {
      icon: <FaKey className="w-6 h-6 text-orange-400" />,
      title: "Token Tracking",
      info: "Monitor API token usage to prevent abuse and enforce security policies.",
    },
    {
      icon: <FaRegFileAlt className="w-6 h-6 text-slate-500" />,
      title: "Log Analysis",
      info: "Aggregate and analyze logs to trace issues, improve uptime, and strengthen observability.",
    },
  ];

  return (
    <section className="px-6 min-h-dvh relative flex flex-col items-center">
      <div className="absolute magic-grid opacity-50 left-0 top-0 w-full h-full max-h-screen">
        <div className="absolute z-1 left-0 top-0 w-full h-full bg-gradient-to-b from-transparent to-white"></div>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="z-2 mt-24 mb-6 uppercase text-[#262626] text-3xl font-bold tracking-wider"
      >
        Solutions
      </motion.h2>

      <section className="w-full max-w-[700px] flex flex-col">
        <ul className="w-full flex flex-col gap-6">
          {data.map((record, i) => (
            <motion.li
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={cardVariants}
            >
              <SoloCard data={record} />
            </motion.li>
          ))}
        </ul>
      </section>
    </section>
  );
};

export default Page;
