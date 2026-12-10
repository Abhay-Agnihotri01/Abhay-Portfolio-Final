/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-nested-ternary */

import CustomHead from '@src/components/dom/CustomHead';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { gsap } from 'gsap';
import defaultExperience from '@src/constants/experience';
import styles from '@src/pages/experience/experience.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { normalizeExperienceList } from '@src/utils/experience';
import { useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useWindowSize } from '@darkroom.engineering/hamo';
import usePortfolioData from '@src/hooks/usePortfolioData';

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Experience - Abhay Agnihotri',
  description:
    'Professional experience, internships, and roles held by Abhay Agnihotri across machine learning, data science, and software engineering.',
};

const seo = {
  title: 'Experience - Abhay Agnihotri | AI & Machine Learning Engineer',
  description:
    'Explore the professional experience of Abhay Agnihotri — machine learning internships, data science work, and software engineering roles.',
  keywords: [
    'Abhay Agnihotri Experience',
    'Machine Learning Internship',
    'Data Science Experience',
    'AI Engineer Experience',
    'Software Developer Experience',
    'Edunet Foundation',
    'Shell India',
  ],
  canonicalPath: '/experience',
  extraSchema: collectionSchema,
};

function Page() {
  const isMobile = useIsMobile();

  const windowSize = useWindowSize();
  const rootRef = useRef();
  const cardRefs = useRef([]);
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));
  const { data } = usePortfolioData();
  const experience = normalizeExperienceList(
    data?.experience || defaultExperience,
  );

  const setupCardAnimations = () => {
    const ctx = gsap.context(() => {
      if (!isLoading) {
        cardRefs.current.slice(0, -1).forEach((cardRef, index) => {
          gsap.set(cardRef, { yPercent: 0 });
          gsap
            .timeline({
              scrollTrigger: {
                id: `experiencePageRef-${index}`,
                trigger: rootRef.current,
                start: `top+=${windowSize.height * index}`,
                end: () =>
                  `+=${(cardRefs.current.length - 2) * windowSize.height}`,
                scrub: true,
                scroller: document?.querySelector('main'),
                invalidateOnRefresh: true,
              },
            })
            .to(cardRef, {
              yPercent: 100,
              stagger: 1,
            });
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupCardAnimations();
    return () => ctx.kill();
  }, [isLoading, windowSize.height]);

  return (
    <>
      <CustomHead {...seo} />
      <section className={clsx(styles.titleContainer, 'layout-block-inner')}>
        <h1 className={clsx(styles.title, 'h1')}>Experience</h1>
      </section>
      <section
        ref={rootRef}
        className={clsx(styles.root, 'layout-block-inner')}
      >
        <div className={styles.innerContainer}>
          {experience.map((job, index) => (
            <Link
              aria-label={`Go to ${job.company}`}
              id={job.id}
              key={job.id}
              scroll={false}
              href={job.link}
              className={clsx(styles.card)}
            >
              <div
                style={
                  !isMobile
                    ? {
                        height:
                          index === experience.length - 1
                            ? '200svh'
                            : `${200 + 100 * index}svh`,
                        top: index === 0 ? '0px' : '-100svh',
                      }
                    : {
                        height:
                          index === experience.length - 1
                            ? '124svh'
                            : `${200 + 100 * index}svh`,
                        top: index === 0 ? '0px' : '-62svh',
                      }
                }
                className={styles.projectsWrap}
              >
                <div className={clsx(styles.container, 'layout-grid-inner')}>
                  <div className={styles.projectsDetails}>
                    <h6 className={clsx(styles.text, 'h6')}>{job.period}</h6>
                    <h3 className={clsx(styles.text, styles.company, 'h3')}>
                      {job.company}
                    </h3>
                    <h6 className={clsx(styles.text, styles.role, 'h6')}>
                      {job.role}
                    </h6>
                    <div className={clsx(styles.text, styles.location, 'p-x')}>
                      {job.location}
                    </div>
                    <div className={clsx(styles.text, styles.desc, 'p-l')}>
                      {job.details[0] || job.desc}
                    </div>
                  </div>
                  <div className={styles.imageContainer}>
                    <Image
                      priority={index === 0}
                      sizes="50vw"
                      src={job.image}
                      fill
                      alt={`${job.company} artwork`}
                    />
                  </div>
                </div>
              </div>
              <div
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={styles.canvas}
              >
                <Image
                  priority={index === 0}
                  loading={index === 0 ? undefined : 'lazy'}
                  sizes="100vw"
                  className={
                    index === 0
                      ? styles.firstCard
                      : index === experience.length - 1
                        ? styles.lastCard
                        : undefined
                  }
                  src={job.imageBlur || job.image}
                  fill
                  alt=""
                  aria-hidden
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default Page;
