import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  companyName: z.string().trim().min(2, "Please enter your company or organization name"),
  phone: z
    .string()
    .trim()
    .max(25, "Phone number is too long")
    .optional()
    .or(z.literal("")),
  email: z.string().trim().email("Please enter a valid business email"),
  enquiryType: z.string().trim().optional(),
  grade: z.string().trim().optional(),
  industry: z.string().trim().optional(),
  quantityMt: z.string().trim().optional(),
  packingRequirements: z.string().trim().optional(),
  deliveryLocation: z.string().trim().optional(),
  notes: z.string().trim().max(2000).optional(),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;
