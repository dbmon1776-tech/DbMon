import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionHeader from "../common/SectionHeader";

const FAQs = () => {
  const faqs = [
    {
      id: 1,
      title: "What kind of data can I monitor?",
      body: "You can track newsletter engagement metrics like open rates,  click-through rates, subscriber growth, and more. Custom events and API integrations are also supported.",
    },
    {
      id: 2,
      title: "Can I integrate this with my email marketing tool?",
      body: "Yes, we support integrations with major platforms like  Mailchimp, Sendinblue, ConvertKit, and others via direct plugins or APIs.",
    },
    {
      id: 3,
      title: "Is my data secure?",
      body: "Absolutely. We use end-to-end encryption, follow GDPR compliance, and host all data on secure, ISO-certified cloud servers.",
    },
    {
      id: 4,
      title: " Can I customize reports and dashboards?",
      body: "Yes, our dashboard is fully customizable. You can filter data, set KPIs, and export custom reports to PDF, CSV, or integratewith Google Sheets.",
    },
  ];

  const labels = {
    section: "FAQs",
    title: "Clarity Without Confusion",
    info: "We answer the most common questions with simple, transparent guidance so teams can onboard, monitor, and scale with confidence.",
  };
  return (
    <section className="my-10 w-full max-w-[1200px] p-6 flex flex-col gap-4 items-center">
      <SectionHeader labels={labels} />
      <div className="mt-4  w-full max-w-[1200px] flex gap-6 justify-center">
        <div className="w-full max-w-[750px] flex-[1] flex flex-col">
          <Accordion type="single" collapsible>
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={`item-${faq.id}`}>
                <AccordionTrigger className="text-base md:text-lg lg:text-xl">
                  {faq.title}
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base lg:text-lg text-gray-600">
                  {faq.body}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        {/* <div className="flex-[0.25] relative min-h-full border-[1px] rounded-xl">
                <div className=" absolute bottom-4 p-4 border-[1px] rounded-lg w-[90%] left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <p className=" font-medium text-lg whitespace-nowrap">Still have Questions</p>
                    <Button variant={"default"}>Contact Us</Button>
                </div>
            </div> */}
      </div>
    </section>
  );
};

export default FAQs;
