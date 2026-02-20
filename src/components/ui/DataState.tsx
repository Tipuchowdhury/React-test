import { ReactNode } from 'react';

type DataStateProps<T> = {
  loading: boolean;
  error: string;
  data: T;
  isEmpty?: (data: T) => boolean;
  onLoading?: () => ReactNode;
  onError?: (error: string) => ReactNode;
  onEmpty?: () => ReactNode;
  children: (data: T) => ReactNode;
};

export function DataState<T>({
  loading,
  error,
  data,
  isEmpty = () => false,
  onLoading,
  onError,
  onEmpty,
  children
}: DataStateProps<T>): ReactNode {
  if (loading) {
    return onLoading ? onLoading() : <p className="data-state-loading">Loading...</p>;
  }

  if (error) {
    return onError ? (
      onError(error)
    ) : (
      <p className="data-state-error" role="alert">
        {error}
      </p>
    );
  }

  if (isEmpty(data)) {
    return onEmpty ? onEmpty() : <p className="data-state-empty">No data available.</p>;
  }

  return children(data);
}
