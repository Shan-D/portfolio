import type { Project } from "../../types/portfolio";
import { aatsProject } from "./aats";
import { supplyManagementProject } from "./supply-management-system";
import { tradexProject } from "./tradex";
import { vatInvoiceProject } from "./vat-fuel-tax-invoice-generator";

export const projects: Project[] = [
  aatsProject,
  supplyManagementProject,
  tradexProject,
  vatInvoiceProject,
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
