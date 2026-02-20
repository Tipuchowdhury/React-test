import { useCallback, useEffect, useState } from 'react';
import { fetchProjects, type Project } from '@/api/projects';
import { useAppState } from '@/state/AppStateContext';

type UseProjectsResult = {
  projects: Project[];
  loading: boolean;
  error: string;
  reload: () => Promise<void>;
};

export function useProjects(): UseProjectsResult {
  const { state, dispatch } = useAppState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchProjects();
      dispatch({ type: 'set_projects', payload: data });
    } catch {
      setError('Unable to fetch projects.');
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    projects: state.projects,
    loading,
    error,
    reload: load
  };
}
