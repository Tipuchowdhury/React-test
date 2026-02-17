import { useCallback, useEffect, useState } from 'react';
import { fetchProjects, Project } from '@/api/projects';

type UseProjectsResult = {
  projects: Project[];
  loading: boolean;
  error: string;
  reload: () => Promise<void>;
};

export function useProjects(): UseProjectsResult {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchProjects();
      setProjects(data);
    } catch {
      setError('Unable to fetch projects.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    projects,
    loading,
    error,
    reload: load
  };
}
