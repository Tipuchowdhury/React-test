import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DataState } from '@/components/ui/DataState';
import { StatusBadge } from '@/components/ui/StatusBadge';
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

      <DataState
        loading={loading}
        error={error}
        data={projects}
        isEmpty={(data) => data.length === 0}
        onLoading={() => <p className="data-state-loading">Loading projects...</p>}
        onError={(err) => (
          <div className="data-state-error">
            <p role="alert">{err}</p>
            <Button onClick={() => void reload()} className="mt-2">
              Retry
            </Button>
          </div>
        )}
        onEmpty={() => <p className="data-state-empty">No projects available.</p>}
      >
        {(projects) => (
          <ul className="project-list" aria-label="project-list">
            {projects.map((project) => (
              <li key={project.id} className="project-item">
                <div className="project-item-header">
                  <strong>{project.name}</strong>
                  <StatusBadge status={project.status} />
                </div>
                <span className="project-item-owner">Owner: {project.owner}</span>
                <Link to={`/projects/${project.id}`} className="project-item-link">
                  View Details →
                </Link>
              </li>
            ))}
          </ul>
        )}
      </DataState>
    </section>
  );
}
