import { z } from "zod"

// Signup Step 1: User Details
export const signupStep1Schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid work email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"),
})

// Signup Step 2: Company Details
export const signupStep2Schema = z.object({
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  industry: z.enum(["Banking", "Manufacturing", "Healthcare", "Education", "Other"], {
    required_error: "Please select an industry",
  }),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms and privacy policy",
  }),
})

// Signup Step 3: OTP Verification
export const signupStep3Schema = z.object({
  emailCode: z.string().length(6, "Email code must be 6 digits"),
  phoneCode: z.string().length(6, "Phone code must be 6 digits"),
})

// Complete signup data
export const completeSignupSchema = signupStep1Schema.merge(signupStep2Schema).merge(signupStep3Schema)

// Signin
export const signinSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
})

export type SignupStep1 = z.infer<typeof signupStep1Schema>
export type SignupStep2 = z.infer<typeof signupStep2Schema>
export type SignupStep3 = z.infer<typeof signupStep3Schema>
export type CompleteSignup = z.infer<typeof completeSignupSchema>
export type Signin = z.infer<typeof signinSchema>
