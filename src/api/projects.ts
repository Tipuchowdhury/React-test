import { withDelay } from "@/api/httpClient";

export type Project = {
  id: string;
  name: string;
  owner: string;
  status: "active" | "draft";
};

const MOCK_PROJECTS: Project[] = [
  { id: "p-001", name: "Alpha Platform", owner: "A. Khan", status: "active" },
  { id: "p-002", name: "Billing Revamp", owner: "M. Chan", status: "draft" },
  { id: "p-003", name: "Mobile Migration", owner: "S. Patel", status: "active" }
];

export function fetchProjects(): Promise<Project[]> {
  return withDelay(() => MOCK_PROJECTS, 800);
}
