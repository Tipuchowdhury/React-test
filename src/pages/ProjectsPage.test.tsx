import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProjectsPage } from '@/pages/ProjectsPage';
import * as projectsApi from '@/api/projects';

vi.mock('@/api/projects');

describe('ProjectsPage', () => {
  it('renders project list from API', async () => {
    vi.mocked(projectsApi.fetchProjects).mockResolvedValue([
      { id: 'x-1', name: 'Test Project', owner: 'R. Doe', status: 'active' }
    ]);

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/loading projects/i)).toBeInTheDocument();
    expect(await screen.findByText('Test Project')).toBeInTheDocument();
    expect(screen.getByText(/owner: r. doe/i)).toBeInTheDocument();
  });
});
