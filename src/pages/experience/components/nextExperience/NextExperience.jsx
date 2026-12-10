import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import styles from '@src/pages/experience/components/nextExperience/styles/nextExperience.module.scss';

function NextExperience({ nextExperience }) {
  return (
    <>
      <section className={clsx(styles.titleContainer, 'layout-block-inner')}>
        <h1 className={clsx(styles.title, 'h1')}>
          <AppearByWords>Next Role</AppearByWords>
        </h1>
      </section>
      <section className={clsx(styles.nextRoot, 'layout-block-inner')}>
        <div className={styles.innerContainer}>
          <Link
            aria-label={`Go to ${nextExperience.company}`}
            id={nextExperience.id}
            scroll={false}
            href={nextExperience.link}
            className={clsx(styles.card)}
          >
            <div className={styles.projectsWrap}>
              <div className={clsx(styles.container, 'layout-grid-inner')}>
                <div className={styles.projectsDetails}>
                  <h6 className={clsx(styles.text, 'h6')}>
                    {nextExperience.period}
                  </h6>

                  <h3 className={clsx(styles.text, 'h3')}>
                    {nextExperience.company}
                  </h3>

                  <h6 className={clsx(styles.text, 'h6')}>
                    {nextExperience.role}
                  </h6>
                </div>
                <div className={styles.imageContainer}>
                  <Image
                    priority
                    sizes="100%"
                    src={nextExperience.image}
                    fill
                    alt={nextExperience.company}
                  />
                </div>
              </div>
            </div>

            <div className={styles.canvas}>
              <Image
                priority
                sizes="100%"
                src={nextExperience.imageBlur || nextExperience.image}
                fill
                alt={nextExperience.company}
              />
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}

export default NextExperience;
