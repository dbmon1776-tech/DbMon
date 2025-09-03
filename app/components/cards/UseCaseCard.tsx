"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import React, { useRef } from "react";

interface UseCaseCardProps {
  id: number;
  src: string;
  title: string;
  info: string;
}

const UseCaseCard = ({ id, src, title, info }: UseCaseCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      key={id}
      className="relative group w-full h-[300px] lg:h-[350px] bg-gradient-to-b from-blue-50/50 via-white to-white flex flex-col rounded-2xl shadow-md shadow-gray-100 hover:shadow-lg transition-all duration-300 border border-gray-200 overflow-hidden"
    >
      <div className="min-h-[100px] w-full z-1 p-4 lg:p-6 flex flex-col md:gap-1 bg-white">
        <h2 className="text-base lg:text-lg font-semibold text-gray-900">
          {title}
        </h2>
        <p className="text-gray-600 text-sm">{info}</p>
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.6 }}
        className="relative h-full w-full overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full z-[2] h-12 lg:h-20 bg-gradient-to-b from-white to-transparent" />
        <Image
          src={src}
          alt={title}
          fill
          className="absolute object-cover group-hover:scale-105 transition-all delay-200 duration-300 ease-in-out"
          quality={100}
        />
      </motion.div>
    </section>
  );
};

export default UseCaseCard;
