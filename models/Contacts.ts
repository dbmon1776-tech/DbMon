import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    company: String,
    email: String,
    country: String,
    phone: String,
    contactReason: String,
    message: String,
    subscribeNewsletter: Boolean,
  },
  { timestamps: true }
);

export const Contact =
  mongoose.models.Contact || mongoose.model("Contact", ContactSchema);
