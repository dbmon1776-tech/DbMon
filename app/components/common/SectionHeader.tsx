"use client";

import { motion } from "framer-motion";
import React from "react";

export interface SectionHeaderProp {
  section: string;
  title: string;
  info: string;
}

const SectionHeader = ({ labels }: { labels: SectionHeaderProp }) => {
  return (
    <motion.section
      className="px-4 flex flex-col max-w-[700px] gap-2 lg:gap-3 items-center text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.15 }}
      variants={{
        hidden: {},
        visible: {},
      }}
    >
      <motion.h1
        className="md:text-lg text-transparent bg-clip-text bg-gradient-to-br from-blue-700 via-blue-700 to-blue-400 font-medium tracking-wide uppercase"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.5 }}
      >
        {labels.section}
      </motion.h1>

      <motion.h2
        className="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-900"
        variants={{
          hidden: { opacity: 0, y: 12 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6 }}
      >
        {labels.title}
      </motion.h2>

      <motion.p
        className=" text-sm md:text-base text-gray-700"
        variants={{
          hidden: { opacity: 0, y: 12 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {labels.info}
      </motion.p>
    </motion.section>
  );
};

export default SectionHeader;
