import styles from './LoadingSkeleton.module.scss';

interface LoadingSkeletonProps {
  readonly message?: string;
}

export function LoadingSkeleton({ message = 'Loading...' }: LoadingSkeletonProps) {
  return (
    <div className={styles.skeleton}>
      <p className={styles.skeleton__text}>{message}</p>
    </div>
  );
}

