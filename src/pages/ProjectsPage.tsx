import { Button } from '@/components/ui/Button';
import { useProjects } from '@/hooks/useProjects';

export function ProjectsPage() {
  const { projects, loading, error, reload } = useProjects();

  return (
    <section>
      <div className="projects-header">
        <h2>Projects</h2>
        <Button variant="secondary" onClick={() => void reload()}>
          Refresh
        </Button>
      </div>

      {loading && <p>Loading projects...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <ul className="project-list" aria-label="project-list">
          {projects.map((project) => (
            <li key={project.id} className="project-item">
              <strong>{project.name}</strong>
              <span>Owner: {project.owner}</span>
              <span>Status: {project.status}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
