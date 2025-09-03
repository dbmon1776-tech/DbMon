"use client";

import React from "react";
import SoloCard from "../components/cards/SoloCard";
import { SiDatabricks, SiSplunk } from "react-icons/si";
import { MdOutlineMonitorHeart } from "react-icons/md";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const Page = () => {
  const data = [
    {
      icon: <SiDatabricks className="w-8 h-8 text-red-500" />,
      title: "Monitoring Databricks",
      info: "Get deep insights into Databricks clusters, jobs, and queries with real-time alerts and performance metrics.",
    },
    {
      icon: <SiSplunk className="w-8 h-8 text-purple-400" />,
      title: "Monitoring Splunk",
      info: "Seamlessly track logs, alerts, and pipeline health within Splunk to ensure your data flows smoothly.",
    },
    {
      icon: <MdOutlineMonitorHeart className="w-8 h-8 text-yellow-400" />,
      title: "Custom Monitoring per Request",
      info: "Need something specific? We offer tailor-made monitoring solutions built around your unique infrastructure.",
    },
  ];

  return (
    <section className="px-6 min-h-dvh relative flex flex-col items-center">
      <div className="absolute magic-grid opacity-50 left-0 top-0 w-full h-full">
        <div className="absolute z-1 left-0 top-0 w-full h-full bg-gradient-to-b from-transparent to-white"></div>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="z-2 mt-24 mb-6 uppercase text-[#262626] text-3xl font-bold tracking-wider"
      >
        Speciality
      </motion.h2>

      <section className="w-full max-w-[700px] flex flex-col">
        <ul className="w-full flex flex-col gap-6">
          {data.map((record, i) => (
            <motion.li
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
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
