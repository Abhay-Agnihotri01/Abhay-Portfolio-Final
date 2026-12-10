import Link from 'next/link';
import CustomHead from '@src/components/dom/CustomHead';
import styles from './404.module.scss';

function Custom404() {
  return (
    <>
      <CustomHead
        title="404 - Page Not Found | Abhay Agnihotri"
        description="The page you are looking for could not be found. Head back to the homepage or explore the portfolio."
        canonicalPath="/404"
        noindex
      />

      <section className={styles.root}>
        <div className={styles.inner}>
          <p className={styles.code} aria-hidden="true">
            404
          </p>

          <span className={styles.eyebrow}>Error 404</span>

          <h1 className={`${styles.title} h2`}>
            This page drifted into the void.
          </h1>

          <p className={`${styles.text} p-l`}>
            The page you are looking for does not exist, was moved, or the link
            is broken. Let us get you back to something real.
          </p>

          <div className={styles.actions}>
            <Link href="/" className={styles.primary}>
              Back to home
            </Link>
            <Link href="/projects" className={styles.secondary}>
              Explore work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Custom404;
