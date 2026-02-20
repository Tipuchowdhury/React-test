import { withDelay } from '@/api/httpClient';

export type Project = {
  id: string;
  name: string;
  owner: string;
  status: 'active' | 'draft';
};

const MOCK_PROJECTS: Project[] = [
  { id: 'p-001', name: 'Alpha Platform', owner: 'A. Khan', status: 'active' },
  { id: 'p-002', name: 'Billing Revamp', owner: 'M. Chan', status: 'draft' },
  { id: 'p-003', name: 'Mobile Migration', owner: 'S. Patel', status: 'active' }
];

/**
 * Fetches all projects with simulated network delay
 */
export function fetchProjects(): Promise<Project[]> {
  return withDelay(() => MOCK_PROJECTS, 800);
}

/**
 * Fetches a single project by ID with simulated network delay
 * Returns null if project not found
 */
export function fetchProjectById(id: string): Promise<Project | null> {
  return withDelay(() => {
    const project = MOCK_PROJECTS.find((p) => p.id === id);
    return project || null;
  }, 600);
}

/**
 * Updates a project's status with simulated network delay
 * Simulated failure: rejects if updating "p-002" (Billing Revamp)
 */
export async function updateProjectStatus(
  id: string,
  status: 'active' | 'draft'
): Promise<Project> {
  // Simulate a failure scenario for a specific project
  if (id === 'p-002') {
    await withDelay(() => null, 1000);
    throw new Error('Failed to update project status. Access denied.');
  }

  return withDelay(() => {
    const project = MOCK_PROJECTS.find((p) => p.id === id);
    if (!project) {
      throw new Error(`Project with id ${id} not found.`);
    }
    // Update in place for mock
    project.status = status;
    return project;
  }, 1200);
}
