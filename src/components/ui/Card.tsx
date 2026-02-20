import { PropsWithChildren } from 'react';

type CardProps = PropsWithChildren<{
  title: string;
  className?: string;
}>;

export function Card({ title, children, className = '' }: CardProps) {
  return (
    <div className={`card ${className}`.trim()}>
      <h3 className="card-title">{title}</h3>
      <div className="card-content">{children}</div>
    </div>
  );
}
