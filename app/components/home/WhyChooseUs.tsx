import React from "react";
import SectionHeader from "../common/SectionHeader";
import UseCaseCard from "../cards/UseCaseCard";

const WhyChooseUs = () => {
  const data = [
    {
      id: 1,
      src: "/assets/bgs/wcd1.png",
      title: "Databricks Monitoring",
      info: "Monitor jobs, clusters, and queries with real-time alerts to prevent disruptions and optimize usage.",
    },
    {
      id: 2,
      src: "/assets/bgs/wcd2.png",
      title: "Splunk Monitoring",
      info: "Collect and analyze Databricks logs and metrics in Splunk for better visibility and faster troubleshooting.",
    },
    {
      id: 3,
      src: "/assets/bgs/wc5.png",
      title: "Realtime Monitoring",
      info: "Get live updates on job execution, errors, and system metrics as they happen.",
    },
    {
      id: 4,
      src: "/assets/bgs/wcd6.png",
      title: "Compute Usage",
      info: "Track CPU and memory utilization across clusters to detect bottlenecks and over-provisioning.",
    },
  ];

  const labels = {
    section: "Use Cases",
    title: "Insight That Drives Action",
    info: "DbMon empowers data teams to make faster, smarter decisions by providing actionable insights into costs, performance, and reliability across Databricks environments.",
  };

  return (
    <section className="pt-20 w-full max-w-[1200px] min-h-dvh px-6 flex flex-col items-center">
      <SectionHeader labels={labels} />
      <ul className="relative my-8 md:my-12 lg:my-14 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-5 lg:gap-6">
        {data.map((item) => (
          <UseCaseCard key={item.id} {...item} />
        ))}
      </ul>
    </section>
  );
};

export default WhyChooseUs;
