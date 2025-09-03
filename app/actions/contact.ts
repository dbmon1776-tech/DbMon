"use server";
import { z } from "zod";
import { connect } from "@/lib/db";
import { appendToSheet, getGoogleSheetsClient } from "@/lib/google-sheets";
import { Contact } from "@/models/Contacts";
import { format } from "date-fns";
const contactReasons = [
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
const formSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  company: z.string().min(2),
  email: z.string().email(),
  country: z.string().min(2),
  phone: z.string(),
  contactReason: z.string().min(0),
  message: z.string().min(2),
  subscribeNewsletter: z.boolean(),
});
export async function saveContactForm(data: {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  country: string;
  phone: string;
  contactReason: string;
  message: string;
  subscribeNewsletter: boolean;
  countryDesc: string;
}) {
  try {
    const submissionDate = format(new Date(), "dd-MM-yyyy");
    let reasonDesc = "";
    contactReasons.forEach((r) => {
      if (r.value == data.contactReason) {
        reasonDesc = r.label;
      }
    });
    await connect();
    await Contact.create(data);
    const validatedData = formSchema.parse(data);
    const sheets = await getGoogleSheetsClient();
    const sheetData = [
      [
        validatedData.firstName,
        validatedData.lastName,
        validatedData.email,
        validatedData.company,
        data.countryDesc,
        validatedData.phone,
        reasonDesc,
        validatedData.message,
        validatedData.subscribeNewsletter ? "Yes" : "No",
        submissionDate,
      ],
    ];

    await appendToSheet(sheets, sheetData);
    console.log("Data synced to Google Sheets.");

    return { success: true };
  } catch (error) {
    console.error("Failed to save contact:", error);
    return { success: false, error: "Failed to save contact." };
  }
}
