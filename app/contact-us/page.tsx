import ContactForm from "../components/forms/ContactForm";

const page = () => {
  const pageData = {
    title: "GET IN TOUCH WITH THE DBMON TEAM",
    subheading:
      "We're here to help you monitor smarter. Whether you have a question, suggestion, or partnership idea — reach out and we'll get back to you shortly.",
  };
  return (
    <section className="px-6 min-h-dvh relative flex flex-col gap-5 items-center">
      <div className=" absolute magic-grid opacity-50 left-0 top-0 w-full h-full ">
        <div className=" absolute z-1 left-0 top-0 w-full h-full bg-gradient-to-b from-transparent to-white"></div>
      </div>
      <div className="z-2 mt-24 w-full max-w-[800px] flex flex-col items-center gap-2 ">
        <p className=" text-[#262626] text-lg-3xl font-bold tracking-wider text-center">
          {pageData.title}
        </p>
        <p className="text-sm md:text-base lg:text-lg text-gray-600 leading-5 text-center">
          {pageData.subheading}
        </p>
      </div>
      <section className="z-2 w-full max-w-[700px] flex flex-col">
        <ContactForm />
      </section>
    </section>
  );
};

export default page;
