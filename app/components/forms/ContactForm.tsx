"use client";

import { RiLoaderLine } from "react-icons/ri";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import * as countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { useState } from "react";
import { saveContactForm } from "@/app/actions/contact";
import { toast } from "sonner";

countries.registerLocale(enLocale);

const countryOptions = Object.entries(
  countries.getNames("en", { select: "official" })
).map(([code, name]) => ({
  label: name,
  value: code,
}));

export const contactReasons = [
  {
    value: "generalInquiry",
    label: "General Inquiry",
  },
  {
    value: "requestDemo",
    label: "Request a Demo (Coming Soon)",
  },
  {
    value: "partnershipOpportunities",
    label: "Partnership Opportunities",
  },
  {
    value: "earlyAccessRequest",
    label: "Early Access Request",
  },
];

export const formSchema = z.object({
  firstName: z.string().min(2, {
    message: "First Name must be at least 2 characters.",
  }),
  lastName: z.string().min(2, {
    message: "Last Name must be at least 2 characters.",
  }),
  company: z.string().min(2, {
    message: "Company Name must be at least 2 characters.",
  }),
  email: z.string().email("Invalid email address"),
  country: z.string().min(2, {
    message: "Country is required",
  }),
  phone: z.string(),
  contactReason: z.string().min(0, {
    message: "Contact Reason is required",
  }),
  message: z.string().min(2, {
    message: "Message is required",
  }),
  subscribeNewsletter: z.boolean(),
});
const ContactForm = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  console.log(selectedCountry);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      company: "",
      email: "",
      country: "",
      phone: "",
      contactReason: "",
      message: "",
      subscribeNewsletter: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    const countryDesc =
      countryOptions.find((r) => r.value == values.country)?.label || "-";
    const contactData = { ...values, countryDesc };
    const result = await saveContactForm(contactData);
    if (result.success) {
      form.reset();
      setSelectedCountry("");
      console.log("Form saved successfully!");
      toast("Form saved successfully!");

      // Optionally reset form or show toast
    } else {
      console.error(result.error);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full p-4 md:p-6 lg:p-8 grid grid-cols-2 items-start gap-3 md:gap-4 lg:gap-6 border-[1px] border-gray-300 bg-white rounded-2xl"
      >
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                First Name <span className=" text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input placeholder="First Name" {...field} />
              </FormControl>
              <FormMessage className=" text-xs" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                Last Name <span className=" text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input placeholder="Last Name" {...field} />
              </FormControl>
              <FormMessage className=" text-xs" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                Company <span className=" text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input placeholder="Company" {...field} />
              </FormControl>
              <FormMessage className=" text-xs" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                Email <span className=" text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input type="email" placeholder="Email" {...field} />
              </FormControl>
              <FormMessage className=" text-xs" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="country"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1">
                Country<span className="text-red-500">*</span>
              </FormLabel>
              <Select
                onValueChange={(value) => {
                  setSelectedCountry(value);
                  field.onChange(value);
                }}
                value={field.value}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger className=" w-full">
                    <SelectValue placeholder="Select a country" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="max-h-[200px]">
                  {countryOptions.map((country) => (
                    <SelectItem key={country.value} value={country.value}>
                      {country.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input placeholder="Phone" {...field} />
              </FormControl>
              <FormMessage className=" text-xs" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="contactReason"
          render={({ field }) => (
            <FormItem className="col-span-2">
              <FormLabel className="flex items-center gap-1">
                Contact Reason <span className=" text-red-500">*</span>
              </FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger className=" w-full">
                    <SelectValue placeholder="Contact Reason" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className=" transform-none duration-0">
                  {contactReasons.map((contact) => (
                    <SelectItem key={contact.value} value={contact.value}>
                      {contact.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className=" col-span-2">
              <FormLabel className="flex items-center gap-1">
                Message <span className=" text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Messsage"
                  {...field}
                  className=" max-h-30 min-h-30"
                />
              </FormControl>
              <FormMessage className=" text-xs" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="subscribeNewsletter"
          render={({ field }) => (
            <FormItem className="col-span-2 flex items-center">
              <FormControl>
                <input
                  type="checkbox"
                  id="subscribeNewsletter"
                  checked={field.value}
                  onChange={field.onChange}
                  className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
              </FormControl>
              <FormLabel
                htmlFor="subscribeNewsletter"
                className="text-sm font-normal"
              >
                I want to subscribe to the newsletter
              </FormLabel>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          disabled={
            !form.formState.isDirty ||
            !form.formState.isValid ||
            form.formState.isSubmitting
          }
          className=" col-span-2"
          type="submit"
        >
          {form.formState.isSubmitting ? (
            <>
              <RiLoaderLine className="w-6 h-6 animate-spin" /> Submitting
            </>
          ) : (
            "Submit"
          )}
        </Button>
      </form>
    </Form>
  );
};

export default ContactForm;
