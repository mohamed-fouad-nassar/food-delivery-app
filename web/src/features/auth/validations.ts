import z from "zod";

import {
  USER_ROLES,
  type LoginFormValues,
  type ResetPasswordFormValues,
  type ForgetPasswordFormValues,
} from "@/features/auth/types";

export const userRoles = [
  { label: "Customer", value: USER_ROLES.CUSTOMER },
  { label: "Restaurant Owner", value: USER_ROLES.RESTAURANT_OWNER },
  { label: "Delivery", value: USER_ROLES.DELIVERY },
] as const;
const userRolesValues = userRoles.map((u) => u.value);
const userEnum = z.enum(userRolesValues);
export type UserRole = z.infer<typeof userEnum>;
export const userStatuses = ["PENDING", "ACTIVE", "SUSPENDED"] as const;
export type UserStatus = (typeof userStatuses)[number];

// Register
export const registerSchema = z
  .object({
    firstName: z
      .string("First name is required")
      .min(3, "First name must be at least 3 characters")
      .max(50, "First name cannot exceed 50 characters")
      .trim(),
    lastName: z
      .string("First name is required")
      .min(3, "First name must be at least 3 characters")
      .max(50, "First name cannot exceed 50 characters")
      .trim()
      .optional(),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),
    phoneNumber: z
      .string("Phone number is required")
      .min(1, "Phone number is required")
      .regex(
        /^01[0125][0-9]{8}$/,
        "Invalid Egyptian phone number. Must start with 010, 011, 012, or 015 and be 11 digits long",
      ),
    role: z.enum(userRolesValues),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character",
      ),
    confirmPassword: z
      .string("Repeat password is required")
      .nonempty("Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export const registerDefaultValues = {
  firstName: "",
  email: "",
  phoneNumber: "",
  password: "",
  confirmPassword: "",
  role: userRoles.at(0)?.value,
};

// Login
export const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters."),
});
export const loginDefaultValues: LoginFormValues = {
  email: "",
  password: "",
};

// Forget Password
export const forgetPasswordSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});
export const forgetPasswordDefaultValues: ForgetPasswordFormValues = {
  email: "",
};

// Reset Password
export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character",
      ),
    confirmPassword: z
      .string("Repeat password is required")
      .nonempty("Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export const resetPasswordDefaultValues: ResetPasswordFormValues = {
  password: "",
  confirmPassword: "",
};
