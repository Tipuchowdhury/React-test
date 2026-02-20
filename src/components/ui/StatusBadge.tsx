type StatusBadgeProps = {
  status: 'active' | 'draft';
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusClass = status === 'active' ? 'status-active' : 'status-draft';
  return <span className={`badge ${statusClass}`}>{status}</span>;
}
