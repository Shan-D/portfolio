import type { SocialProfileSlot } from "../types/portfolio";
import { profileData } from "./profile";

export const socialProfileSlots: SocialProfileSlot[] = [
  {
    id: "email",
    label: profileData.contact.email.label,
    href: profileData.contact.email.href,
    displayValue: profileData.contact.email.displayValue,
    available: true,
  },
  {
    id: "github",
    label: profileData.contact.github.label,
    href: profileData.contact.github.href,
    displayValue: profileData.contact.github.displayValue,
    available: true,
  },
  {
    id: "linkedin",
    label: profileData.contact.linkedin.label,
    href: profileData.contact.linkedin.href,
    displayValue: profileData.contact.linkedin.displayValue,
    available: true,
  },
];
