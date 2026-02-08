import { blockedDomains } from "../data/blockedDomains";

export const validateEmail = (value: string) => {
  const domain = value.split("@")[1]?.toLowerCase();

  if (blockedDomains.includes(domain)) {
    return "Business emails only.";
  }

  return "";
};
