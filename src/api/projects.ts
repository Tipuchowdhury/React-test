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

export function fetchProjects(): Promise<Project[]> {
  return withDelay(() => MOCK_PROJECTS, 800);
}

export function fetchProjectById(id: string): Promise<Project | null> {
  return withDelay(() => {
    const project = MOCK_PROJECTS.find((p) => p.id === id);
    return project || null;
  }, 600);
}

export async function updateProjectStatus(
  id: string,
  status: 'active' | 'draft'
): Promise<Project> {
  if (id === 'p-002') {
    await withDelay(() => null, 1000);
    throw new Error('Failed to update project status. Access denied.');
  }

  return withDelay(() => {
    const project = MOCK_PROJECTS.find((p) => p.id === id);
    if (!project) {
      throw new Error(`Project with id ${id} not found.`);
    }
    project.status = status;
    return project;
  }, 1200);
}
