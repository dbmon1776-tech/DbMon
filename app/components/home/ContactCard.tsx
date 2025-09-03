"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { GoLinkExternal } from "react-icons/go";
const data = {
  m1: "Stay ahead of issues. Monitor with precision. Decide with confidence.",
  m2: "Let's talk about how DBMon can help you simplify Databricks monitoring and alerting — securely and effectively.",
};
const ContactCard = () => {
  const router = useRouter();

  return (
    <section className="relative strips-dark-2 p-8 md:p-10 lg:p-14 w-[91%] max-w-[1200px] lg:h-[300px] flex items-center text-white rounded-2xl overflow-hidden">
      {/* Image Container */}
      <div className="isolate absolute right-0 w-1/2 md:w-1/3 lg:w-1/4 mix-blend-overlay opacity-70 aspect-square z-0 ">
        <Image
          src="/assets/bgs/ripple-outline.png"
          alt="DbMon Logo"
          width={500}
          height={500}
          className=" w-full scale-125 h-full object-contain "
        />
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="relative z-10 text-[#f7f7f7] font-[600] text-lg-3xl max-w-[600px]">
          {data.m1}
        </h2>
        <p className="text-sm md:text-base lg:text-xl text-gray-400 max-w-[700px]">
          {data.m2}
        </p>
        <Button
          onClick={() => router.push("/contact-us")}
          variant={"secondary"}
          size={"lg"}
          className=" mt-4 rounded-xl max-w-[300px] text-lg gap-4"
        >
          Contact Us <GoLinkExternal className="w-5 h-5" />
        </Button>
      </div>
    </section>
  );
};

export default ContactCard;
