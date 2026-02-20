import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DataState } from '@/components/ui/DataState';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useProjectDetail } from '@/hooks/useProjectDetail';

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { project, loading, error, updating, updateError, updateStatus, reload } = useProjectDetail(
    id || ''
  );

  if (!id) {
    return <p className="data-state-error">Invalid project ID.</p>;
  }

  return (
    <section>
      <div className="detail-header">
        <Button variant="secondary" onClick={() => navigate('/projects')} className="back-button">
          ← Back to Projects
        </Button>
      </div>

      <DataState
        loading={loading}
        error={error}
        data={project}
        isEmpty={(p) => !p}
        onLoading={() => <p className="data-state-loading">Loading project...</p>}
        onError={(err) => (
          <div className="data-state-error">
            <p role="alert">{err}</p>
            <Button onClick={() => void reload()} className="mt-2">
              Retry
            </Button>
          </div>
        )}
        onEmpty={() => (
          <div className="data-state-empty">
            <p>Project not found.</p>
            <Button onClick={() => navigate('/projects')}>Back to Projects</Button>
          </div>
        )}
      >
        {(proj) => (
          <>
            <Card title="Project Details" className="mb-4">
              <div className="project-details">
                <div className="detail-row">
                  <span className="detail-label">Name</span>
                  <span className="detail-value">{proj?.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Owner</span>
                  <span className="detail-value">{proj?.owner}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">ID</span>
                  <span className="detail-value">{proj?.id}</span>
                </div>
              </div>
            </Card>

            <Card title="Update Status">
              <div className="status-section">
                <div className="status-display">
                  <span className="detail-label">Current Status</span>
                  <StatusBadge status={proj?.status as 'active' | 'draft'} />
                </div>

                <div className="status-actions">
                  <Button
                    onClick={() => void updateStatus('active')}
                    disabled={updating || proj?.status === 'active'}
                    variant={proj?.status === 'active' ? 'secondary' : 'primary'}
                  >
                    {updating && proj?.status !== 'active' ? 'Updating...' : 'Mark as Active'}
                  </Button>

                  <Button
                    onClick={() => void updateStatus('draft')}
                    disabled={updating || proj?.status === 'draft'}
                    variant={proj?.status === 'draft' ? 'secondary' : 'primary'}
                  >
                    {updating && proj?.status !== 'draft' ? 'Updating...' : 'Mark as Draft'}
                  </Button>
                </div>

                {updateError && (
                  <div className="update-error" role="alert">
                    <p>{updateError}</p>
                  </div>
                )}
              </div>
            </Card>
          </>
        )}
      </DataState>
    </section>
  );
}
