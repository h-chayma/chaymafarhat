import { FormState } from "@/types/form-state";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const validateForm = (formData: FormState): string[] => {
  const errors: string[] = [];

  if (!formData.name?.trim()) {
    errors.push("Name is required");
  } else if (formData.name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long");
  }

  if (!formData.email?.trim()) {
    errors.push("Email is required");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.push("Please enter a valid email address");
  }

  if (!formData.subject?.trim()) {
    errors.push("Subject is required");
  } else if (formData.subject.trim().length < 5) {
    errors.push("Subject must be at least 5 characters long");
  }

  if (!formData.message?.trim()) {
    errors.push("Message is required");
  } else if (formData.message.trim().length < 10) {
    errors.push("Message must be at least 10 characters long");
  }

  return errors;
};

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const sanitizeInput = (input: string): string => {
    return input.trim().replace(/<[^>]*>/g, '');
};