"use client";
import { motion } from "framer-motion";
import {
  MdOutlineCrisisAlert,
  MdQueryStats,
  MdOutlineInsights,
  MdOutlineMarkEmailRead,
} from "react-icons/md";
import { VscDashboard } from "react-icons/vsc";
import { FaUserShield } from "react-icons/fa6";
import SectionHeader from "../common/SectionHeader";

const features = [
  {
    icon: (
      <MdOutlineCrisisAlert className="w-6 h-6 lg:w-7 lg:h-7 text-indigo-600 group-hover:scale-110 transition" />
    ),
    title: "Real-Time Alerts",
    info: "Stay updated instantly with intelligent alerts for any abnormal activity across your Databricks environment.",
  },
  {
    icon: (
      <VscDashboard className="w-6 h-6 lg:w-7 lg:h-7 text-pink-600 group-hover:scale-110 transition" />
    ),
    title: "Custom Dashboards",
    info: "Build personalized dashboards to visualize the metrics that matter most to your operations.",
  },
  {
    icon: (
      <MdQueryStats className="w-6 h-6 lg:w-7 lg:h-7 text-emerald-600 group-hover:scale-110 transition" />
    ),
    title: "Advanced Query Monitoring",
    info: "Track slow or failed queries with pinpoint accuracy to optimize performance effortlessly.",
  },
  {
    icon: (
      <FaUserShield className="w-6 h-6 lg:w-7 lg:h-7 text-blue-600 group-hover:scale-110 transition" />
    ),
    title: "Secure Role-Based Access",
    info: "Manage who sees what with robust role-based access control and audit logs.",
  },
  {
    icon: (
      <MdOutlineInsights className="w-6 h-6 lg:w-7 lg:h-7 text-orange-500 group-hover:scale-110 transition" />
    ),
    title: "Historical Performance Insights",
    info: "Analyze trends over time with detailed reports and performance comparisons.",
  },
  {
    icon: (
      <MdOutlineMarkEmailRead className="w-6 h-6 lg:w-7 lg:h-7 text-teal-600 group-hover:scale-110 transition" />
    ),
    title: "Easy Integration Email",
    info: "Get alerts right where you work by integrating DBMon with email channels.",
  },
];

const Feature = () => {
  const labels = {
    section: "Features",
    title: "Monitor Like a Hawk",
    info: "DbMon brings together cost analytics, job monitoring, and cluster tracking into a single platform — unlocking full visibility into your Databricks workflows.",
  };
  return (
    <section className="pt-20 w-full max-w-[1200px] min-h-dvh px-6 flex flex-col items-center">
      <SectionHeader labels={labels} />

      <div className="relative my-8 md:my-12 lg:my-14 w-full">
        <div className="absolute z-0 inset-0 radial-blur"></div>

        <ul className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
          {features.map((item, i) => {
            return (
              <motion.li
                key={i}
                className="group bg-gradient-to-b from-blue-50/50 via-white to-white backdrop-blur-md p-6 min-h-[180px] flex flex-col justify-start gap-2 rounded-2xl shadow-md shadow-gray-100 hover:shadow-lg transition-all duration-300 border border-gray-200"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="mb-3">{item.icon}</div>
                <div>
                  <h2 className="text-base lg:text-lg font-semibold text-gray-900 ">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-gray-600 text-sm">{item.info}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Feature;
