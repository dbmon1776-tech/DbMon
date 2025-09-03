"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import {
  MdDashboardCustomize,
  MdIntegrationInstructions,
  MdTune,
  MdBarChart,
  MdOutlineVisibility,
} from "react-icons/md";
import Head from "next/head";
import ContactCard from "@/app/components/home/ContactCard";

const keyFeatures = [
  {
    id: "1",
    icon: <MdTune className="text-blue-500 w-7 h-7" />,
    title: "Custom Metrics Per Use Case",
    description:
      "Tailor monitoring to your specific application, database, or API. Capture only the metrics you care about.",
  },
  {
    id: "2",
    icon: <MdOutlineVisibility className="text-blue-500 w-7 h-7" />,
    title: "On-Demand Visibility",
    description:
      "Enable deep monitoring for select workflows or endpoints without overwhelming your dashboard with noise.",
  },
  {
    id: "3",
    icon: <MdBarChart className="text-blue-500 w-7 h-7" />,
    title: "Detailed Request-Level Insights",
    description:
      "Track execution time, resource consumption, and failure points at the most granular level.",
  },
  {
    id: "4",
    icon: <MdDashboardCustomize className="text-blue-500 w-7 h-7" />,
    title: "Adjustable Dashboards",
    description:
      "Modify dashboards based on department, role, or objective—no dev work needed after setup.",
  },
  {
    id: "5",
    icon: <MdIntegrationInstructions className="text-blue-500 w-7 h-7" />,
    title: "Plug & Play Integration",
    description:
      "Easily inject custom monitoring scripts or agents into your workflows and see data flow instantly.",
  },
];

const page = () => {
  return (
    <>
      <Head>
        <title>Customize Monitoring per Request | DBMon</title>
        <meta
          name="description"
          content="Customize database and application monitoring on a per-request basis. Tailor metrics, dashboards, and alerts to fit your exact needs."
        />
        <meta
          name="keywords"
          content="custom monitoring, database insights, request-level monitoring, tailored dashboards, DBMon"
        />
      </Head>

      <main className="min-h-screen lg:px-6 flex flex-col items-center">
        <section className="lg:p-2 mt-24 lg:mt-28 px-4 w-full max-w-[1000px] flex flex-col gap-4 md:gap-6 items-center">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-2"
          >
            <div className="order-2 md:order-1 px-4 text-center md:text-start w-full h-full flex flex-col items-center md:items-start justify-center gap-2">
              <p className="md:text-lg text-transparent bg-clip-text bg-gradient-to-br from-blue-700 via-blue-700 to-blue-400 font-medium tracking-wide">
                Customize Monitoring
              </p>
              <h1 className="text-3xl font-semibold">
                Monitor what matters — your way
              </h1>
              <p className="md:mt-2 lg:text-lg text-gray-700">
                DBMon enables customizable monitoring per request, workflow, or
                API — helping you cut noise, focus insights, and streamline
                decision-making.
              </p>
            </div>
            <div className="order-1 md:order-2 relative h-[300px] lg:h-[350px] w-full">
              <Image
                src="/assets/splunkdb/cust1.png"
                alt="Customize Monitoring DBMon"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* Diagram */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
            className="relative mt-4 w-full md:w-1/2 aspect-video border border-gray-200 rounded-xl bg-white shadow-md"
          >
            <Image
              src="/assets/splunkdb/cust2.png"
              alt="Custom Monitoring Flow"
              fill
              className="object-contain"
            />
          </motion.div>

          {/* Features Section */}
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-4 lg:mt-12 w-full flex flex-col items-center gap-4 md:gap-6"
          >
            <div className="text-center w-full flex flex-col items-center gap-2">
              <p className="md:text-lg text-transparent bg-clip-text bg-gradient-to-br from-blue-700 via-blue-700 to-blue-400 font-medium tracking-wide">
                Key Benefits
              </p>
              <h2 className="text-3xl font-semibold">
                Zero noise, all signal. Configure what matters most.
              </h2>
              <p className="md:mt-2 lg:text-lg text-gray-700">
                Gain flexibility and clarity by tailoring your monitoring
                strategies for the workflows that really matter.
              </p>
            </div>
            <ol className="mt-4 w-full flex flex-col">
              {keyFeatures.map((feat, index) => (
                <motion.li
                  key={feat.id}
                  initial={{ opacity: 0, y: -30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.25, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group flex flex-col md:flex-row md:items-center w-full py-3 md:py-5 gap-2 md:gap-6 border-b last:border-b-0"
                >
                  <div className="md:w-[40%] flex flex-col md:flex-row gap-2 md:gap-4 md:items-center">
                    <div className="w-[60px] h-[60px] flex items-center justify-center rounded-xl bg-white shadow-md border border-gray-200 transition-all duration-300 ease-in-out">
                      {feat.icon}
                    </div>
                    <h3 className="text-lg font-semibold">{feat.title}</h3>
                  </div>
                  <p className="w-full text-sm md:text-base text-gray-700 group-hover:text-black transition-all duration-300 ease-in-out">
                    {feat.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </motion.section>
        </section>

        {/* CTA */}
        <div className="pt-20 pb-18 w-full flex justify-center">
          <ContactCard />
        </div>
      </main>
    </>
  );
};

export default page;
