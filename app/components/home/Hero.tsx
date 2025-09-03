"use client";

import { Button } from "@/components/ui/button";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import { motion } from "framer-motion";
import Image from "next/image";
import { IoMdSettings } from "react-icons/io";
import { RiSafeFill } from "react-icons/ri";
import { HiServerStack, HiMiniBellAlert } from "react-icons/hi2";
import { FaCloud } from "react-icons/fa";
import { MdSpeed } from "react-icons/md";
const Hero = () => {
  const heroContent = {
    h1: "Your Ultimate Databricks ",
    h1sub1: "Monitoring Tool",
    h2: "Monitor like a hawk",
    h3: "Empower teams with real-time alerts, smart dashboards, and seamless performance insights for Databricks.",
    p1: "Powerful Monitoring & Smart Alerts for Databricks",
  };

  const features = [
    {
      Icon: (
        <HiMiniBellAlert className=" w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />
      ),
    },
    { Icon: <MdSpeed className=" w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" /> },
    { Icon: <IoMdSettings className=" w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" /> },
    {
      Icon: (
        <RiSafeFill className=" w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8  left-0" />
      ),
    },
    {
      Icon: <HiServerStack className=" w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />,
    },
    { Icon: <FaCloud className=" w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" /> },
  ];

  const positions = [
    { top: "0%", left: "15%" },
    { top: "10%", left: "75%" },
    { top: "-20%", left: "84%" },
    { top: "-30%", left: "5%" },
    { top: "30%", left: "90%" },
    { top: "30%", left: "0%" },
  ];

  const handleScroll = () => {
    const target = document.getElementById("feature-component");
    target?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="relative  w-full min-h-screen flex items-center justify-center overflow-hidden px-4 py-12 grad-3 bg-white dark:bg-black">
      {/* <div className=" absolute z-[1] top-[20%] left-0 border-2 h-[200px] w-[200px] opacity-10 bg-white"></div> */}
      <motion.div
        initial={{ opacity: 0, y: 0, scale: 0.5 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className=" absolute z-0 top-[40%] lg:top-1/3 -translate-y-1/2 left-0 w-full h-1/3 "
      >
        <Image
          src="/assets/bgs/bgRays7.png"
          alt="Database Monitoring"
          width={2000}
          height={2000}
          className=" w-full h-full brightness-150 opacity-50 "
        />
      </motion.div>
      <div className="absolute inset-0 z-10 bg-white mix-blend-soft-light w-full h-full motion-safe:animate-pulse pointer-events-none"></div>
      <motion.div
        animate={{
          scale: [1, 1.025, 1],
          rotate: [0, 5, 0],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute z-[1] flex items-center justify-center left-1/2 -top-1/2 translate-y-0 -translate-x-1/2 h-[120%] aspect-square rounded-full bg-[radial-gradient(circle,_rgba(135,206,250,0.2)_30%,_transparent_80%)] shadow-[0_0_60px_20px_rgba(135,206,250,0.2)]"
      ></motion.div>
      {/* Background Radial Gradient Circles */}
      {/* <div className="absolute z-[2] left-1/2 -translate-x-1/2 w-[41%] aspect-square bg-[radial-gradient(circle,_rgba(198,139,255,0.2)_20%,_transparent_90%)] rounded-full" />
      <div className="absolute z-[1] left-1/2 -translate-x-1/2 w-[42%] aspect-square bg-[radial-gradient(circle,_rgba(198,139,255,0.3)_0%,_transparent_90%)] rounded-full" /> */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 5, 0],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute hidden z-[2] left-1/2 -translate-x-1/2 w-[41%] aspect-square bg-[radial-gradient(circle,_rgba(198,139,255,0.2)_20%,_transparent_90%)] rounded-full"
      />
      <motion.div
        animate={{
          scale: [1, 0.95, 1],
          rotate: [0, -5, 0],
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute hidden z-[1] left-1/2 -translate-x-1/2 w-[42%] aspect-square bg-[radial-gradient(circle,_rgba(198,139,255,0.3)_0%,_transparent_90%)] rounded-full"
      />
      {/* Main Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center gap-5 text-center max-w-3xl"
      >
        <motion.div
          animate={{
            scale: [1, 1.01, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute z-[1] flex items-center justify-center left-1/2 top-[-30%] md:-top-1/2 translate-y-10 -translate-x-1/2 w-fit p-4 aspect-square rounded-full bg-[radial-gradient(circle,_rgba(135,206,250,0.2)_30%,_transparent_80%)] shadow-[0_0_60px_20px_rgba(135,206,250,0.2)]"
        >
          <Image
            src="/assets/bgs/DbHero.png"
            alt="Database Monitoring"
            width={200}
            height={200}
            className=""
          />
        </motion.div>

        {/* Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex absolute translate-y-32 px-3 py-1 z-[2]  items-center gap-2 bg-white text-sm text-gray-700 dark:text-gray-300 border border-gray-300 rounded-full shadow-sm backdrop-blur-md"
        >
          <HiOutlineRocketLaunch className="text-black dark:text-white -4 h-4 md:w-5 md:h-5" />
          <p className=" text-xs ">{heroContent.p1}</p>
        </motion.div>

        <div className="absolute hidden inset-0 items-center justify-center pointer-events-none">
          <div className="relative w-[220px] h-[200px] lg:w-[300px] lg:h-[200px]">
            {features.map((feat, i) => {
              // Spread angles from -π/2 to +π/2 (top semi-circle)
              const angle =
                -Math.PI / 0.93 + (i / (features.length - 1)) * Math.PI * 1.15;
              const radius = 175;
              const x = radius * Math.cos(angle);
              const y = radius * Math.sin(angle);

              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: (i + 2) * 0.1, duration: 0.8 }}
                  className="absolute"
                  style={{
                    top: `calc(2% + ${y}px)`,
                    left: `calc(42% + ${x}px)`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="p-2 bg-blue-50 backdrop-blur-md border text-blue-500 rounded-full shadow-md">
                    {feat.Icon}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none z-10">
          {features.map((feat, i) => {
            const pos = positions[i];

            return (
              <motion.div
                key={i}
                className="absolute"
                initial={{ y: 0, opacity: 0.75, scale: 0.9 }}
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.75, 1, 0.75],
                  scale: [0.9, 1, 0.9],
                }}
                transition={{
                  duration: 4 + (i % 3), // vary speed slightly
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  top: pos.top,
                  left: pos.left,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className="p-2 bg-blue-50/70 backdrop-blur-md border border-blue-200 text-blue-500 rounded-full shadow-md">
                  {feat.Icon}
                </div>
              </motion.div>
            );
          })}
        </div>
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-4xl translate-y-44 md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-600 via-black to-gray-600 bg-clip-text text-transparent"
        >
          {heroContent.h1}
          <br />
          <span className=" bg-gradient-to-r from-blue-400 via-blue-500 to-blue-400 bg-clip-text">
            {heroContent.h1sub1}
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-2 text-sm md:text-base lg:text-lg translate-y-40 text-gray-600 dark:text-gray-300 max-w-xl leading-5"
        >
          {heroContent.h3}
        </motion.h3>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          {/* <Button
            variant="default"
            size="lg"
            className="translate-y-40 rounded-full text-lg gap-3 px-6 py-4"
            
          >
            Get Started <GoLinkExternal className="w-5 h-5" />
          </Button> */}
          <Button
            onClick={handleScroll}
            size={"lg"}
            className="relative mt-2 translate-y-40 lg:text-lg lg:px-10 lg:py-6  bg-blue-600 hover:bg-blue-700 overflow-hidden 
          before:absolute before:rotate-90 before:left-0 hover:before:left-1/2 before:w-8 before:h-1/2 before:bg-gradient-to-b before:from-white before:to-transparent before:blur-md before:scale-125 before:transition-all before:duration-200 before:ease-in-out"
            aria-label="Get Started"
          >
            Get Started
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
