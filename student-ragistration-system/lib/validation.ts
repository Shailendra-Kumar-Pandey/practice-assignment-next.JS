import { z } from "zod";

export const registrationSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  phone: z.string().trim().min(7, "Enter a valid phone number.").max(20, "Phone number must be 20 characters or fewer.").regex(/^[+()\d.\-\s]+$/, "Enter a valid phone number."),
  password: z.string().min(8, "Password must be at least 8 characters.").max(72, "Password must be 72 characters or fewer.").regex(/[A-Za-z]/, "Password must include a letter.").regex(/\d/, "Password must include a number."),
  course: z.enum([
    "Computer Science",
    "Data Science",
    "Business Administration",
    "Graphic Design",
    "Cybersecurity",
  ], { error: "Choose a course of interest." }),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  password: z.string().min(1, "Enter your password.").max(72, "Password is too long."),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
