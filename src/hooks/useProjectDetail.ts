import { useCallback, useEffect, useState } from 'react';
import { fetchProjectById, updateProjectStatus, type Project } from '@/api/projects';
import { useAppState } from '@/state/AppStateContext';

type UseProjectDetailResult = {
  project: Project | null;
  loading: boolean;
  error: string;
  updating: boolean;
  updateError: string;
  updateStatus: (status: 'active' | 'draft') => Promise<void>;
  reload: () => Promise<void>;
};
export function useProjectDetail(projectId: string): UseProjectDetailResult {
  const { dispatch } = useAppState();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchProjectById(projectId);
      if (data) {
        setProject(data);
      } else {
        setError(`Project with id ${projectId} not found.`);
      }
    } catch {
      setError('Failed to load project.');
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  const updateStatus = useCallback(
    async (status: 'active' | 'draft') => {
      setUpdating(true);
      setUpdateError('');

      try {
        const updated = await updateProjectStatus(projectId, status);
        setProject(updated);
        dispatch({
          type: 'update_project_status',
          payload: { id: projectId, status }
        });
      } catch (err) {
        setUpdateError(err instanceof Error ? err.message : 'Failed to update project status.');
      } finally {
        setUpdating(false);
      }
    },
    [projectId, dispatch]
  );

  useEffect(() => {
    void load();
  }, [load]);

  return {
    project,
    loading,
    error,
    updating,
    updateError,
    updateStatus,
    reload: load
  };
}
