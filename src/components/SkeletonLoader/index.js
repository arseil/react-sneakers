import ContentLoader from 'react-content-loader';
import styles from '../Card/Card.module.scss';

export function SkeletonLoader() {
  return (
    <div className={styles.card}>
      <ContentLoader
        speed={2}
        width="100%"
        height={225}
        viewBox="0 0 150 265"
        backgroundColor="#f3f3f3"
        foregroundColor="#ecebeb"
      >
        <rect x="1" y="0" rx="10" ry="10" width="150" height="140" />
        <rect x="0" y="167" rx="5" ry="5" width="150" height="15" />
        <rect x="0" y="187" rx="5" ry="5" width="100" height="15" />
        <rect x="1" y="234" rx="5" ry="5" width="80" height="25" />
        <rect x="118" y="230" rx="10" ry="10" width="32" height="32" />
      </ContentLoader>
    </div>
  );
}
