import type { Project } from "../../types/portfolio";
import { aatsProject } from "./aats";
import { supplyManagementProject } from "./supply-management";
import { tradexProject } from "./tradex";
import { vatInvoiceProject } from "./vat-invoice-generator";
import { restaurantOsProject } from "./restaurant-os";

export const projects: Project[] = [
  aatsProject,
  supplyManagementProject,
  tradexProject,
  vatInvoiceProject,
  restaurantOsProject,
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
