"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import {
  MdDashboardCustomize,
  MdIntegrationInstructions,
  MdNotificationsActive,
  MdQueryStats,
  MdSpeed,
} from "react-icons/md";
import ContactCard from "../components/home/ContactCard";
import Head from "next/head";

const keyFeatures = [
  {
    id: "1",
    icon: <MdSpeed className="text-blue-500 w-7 h-7" />,
    title: "Real-Time Metrics",
    description:
      "Monitor live database performance — from query time and CPU usage to connection counts and disk I/O — directly within your Splunk dashboards.",
  },
  {
    id: "2",
    icon: <MdQueryStats className="text-blue-500 w-7 h-7" />,
    title: "Query-Level Insights",
    description:
      "Analyze slow queries, execution frequency, and resource consumption to pinpoint and resolve bottlenecks faster.",
  },
  {
    id: "3",
    icon: <MdNotificationsActive className="text-blue-500 w-7 h-7" />,
    title: "Smart Alerts & Thresholds",
    description:
      "Configure custom alerts for anomalies, errors, or performance drops, and get notified instantly via your existing Splunk alerting system.",
  },
  {
    id: "4",
    icon: <MdDashboardCustomize className="text-blue-500 w-7 h-7" />,
    title: "Pre-Built Dashboards",
    description:
      "Launch with fully designed dashboards tailored for MySQL, PostgreSQL, MongoDB, Oracle, and more — no extra setup needed.",
  },
  {
    id: "5",
    icon: <MdIntegrationInstructions className="text-blue-500 w-7 h-7" />,
    title: "Simple Integration",
    description:
      "Get started in minutes with our lightweight DBMon agent and Splunk Universal Forwarder. No heavy configuration or overhead.",
  },
];

const page = () => {
  return (
    <>
      <Head>
        <title>Splunk DBMon | Database Monitoring Dashboard</title>
        <meta
          name="description"
          content="Real-time database monitoring in Splunk using DBMon. Get query insights, pre-built dashboards, and performance alerts for MySQL, PostgreSQL, MongoDB & Oracle."
        />
        <meta
          name="keywords"
          content="Splunk, DBMon, database monitoring, dashboards, MySQL, PostgreSQL, MongoDB, Oracle"
        />
      </Head>

      <main className="min-h-screen lg:px-6 flex flex-col items-center">
        <section className="lg:p-2 mt-24 lg:mt-28 px-4 w-full max-w-[1000px] flex flex-col gap-4 md:gap-6 items-center">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-2"
          >
            <div className="order-2 md:order-1 px-4 text-center md:text-start w-full h-full flex flex-col items-center md:items-start justify-center gap-2">
              <p className="md:text-lg text-transparent bg-clip-text bg-gradient-to-br from-blue-700 via-blue-700 to-blue-400 font-medium tracking-wide">
                Splunk DbMon
              </p>
              <h1 className="text-3xl font-semibold">
                Powerful DB monitoring, built for visibility
              </h1>
              <p className="md:mt-2 lg:text-lg text-gray-700">
                DBMon for Splunk gives real-time insights into database
                performance, queries, and issues — all within your Splunk
                dashboard. Stay ahead, reduce downtime, and take control.
              </p>
            </div>
            <div className="order-1 md:order-2 relative h-[300px] lg:h-[350px] w-full">
              <Image
                src="/assets/splunkdb/splunkDB.png"
                alt="Splunk Database Monitoring"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* Diagram Image */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
            className="relative mt-4 w-full md:w-1/2 aspect-video border border-gray-200 rounded-xl bg-white shadow-md"
          >
            <Image
              src="/assets/splunkdb/img2.png"
              alt="Splunk Workflow"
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
                Key Features
              </p>
              <h2 className="text-3xl font-semibold">
                Deep visibility and control over your database infrastructure.
              </h2>
              <p className="md:mt-2 lg:text-lg text-gray-700">
                DBMon empowers teams with real-time metrics, alerts, and
                visualizations — optimized for use with Splunk.
              </p>
            </div>
            <ol className="mt-4 w-full flex flex-col">
              {keyFeatures.map((feat, index) => (
                <motion.li
                  key={feat.id}
                  initial={{ opacity: 0, y: 0 }}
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

        {/* CTA Section */}
        <div className="pt-20 pb-18 w-full flex justify-center">
          <ContactCard />
        </div>
      </main>
    </>
  );
};

export default page;
