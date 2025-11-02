import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.copyright}>
              <p>&copy; {new Date().getFullYear()} Blog Posts - Developed by Isuru Gajasinghe.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

