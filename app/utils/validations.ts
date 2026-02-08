import { blockedDomains } from "../data/blockedDomains";

export const validateEmail = (value: string) => {
  if (!value) return "Email is required.";

  const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  if (!emailRegex.test(value)) return "Invalid email format.";

  const domain = value.split("@")[1]?.toLowerCase();
  if (blockedDomains.includes(domain)) {
    return "Business emails only.";
  }

  return "";
};

export const validateReason = (value: string) => {
  if (!value.trim()) return "Reason is required.";

  if (value.trim().length < 20) return "Reason must be at least 20 characters.";

  return "";
};
