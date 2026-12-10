/* eslint-disable react/jsx-props-no-spreading */
import { useEffect, useMemo, useRef } from 'react';

import CustomHead from '@src/components/dom/CustomHead';
import ExperienceDetails from '@src/pages/experience/components/experienceDetails/ExperienceDetails';
import ExperienceImages from '@src/pages/experience/components/experienceImages/ExperienceImages';
import NextExperience from '@src/pages/experience/components/nextExperience/NextExperience';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import clsx from 'clsx';
import { gsap } from 'gsap';
import defaultExperience from '@src/constants/experience';
import styles from '@src/pages/experience/experienceDetail.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { getExperienceId, normalizeExperienceList } from '@src/utils/experience';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useWindowSize } from '@darkroom.engineering/hamo';
import usePortfolioData from '@src/hooks/usePortfolioData';

const DEFAULT_EXPERIENCE_THEME = {
  primary: '#28282b',
  secondary: '#f0f4f1',
  accentColor: '#f9f9f9',
  fillColor: '#f2ffbd',
  menuColor: '#28282b',
  menuFontColor: '#f0f4f1',
};

function Page({ id }) {
  const isMobile = useIsMobile();
  const rightContainerRef = useRef();
  const leftContainerRef = useRef();
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));
  const windowSize = useWindowSize();
  const { data } = usePortfolioData();
  const experienceList = normalizeExperienceList(
    data?.experience || defaultExperience,
  );

  const experienceIndex = useMemo(() => {
    const idx = experienceList.findIndex((job) => getExperienceId(job) === id);
    return idx >= 0 ? idx : 0;
  }, [id, experienceList]);
  const currentExperience =
    experienceList[experienceIndex] || experienceList[0];

  const updateCSSVariables = (job = {}) => {
    gsap.set('html', {
      '--black': job.primary || DEFAULT_EXPERIENCE_THEME.primary,
      '--white': job.secondary || DEFAULT_EXPERIENCE_THEME.secondary,
      '--accentColor':
        job.accentColor || DEFAULT_EXPERIENCE_THEME.accentColor,
      '--fillColor': job.fillColor || DEFAULT_EXPERIENCE_THEME.fillColor,
      '--menuColor': job.menuColor || DEFAULT_EXPERIENCE_THEME.menuColor,
      '--menuFontColor':
        job.menuFontColor || DEFAULT_EXPERIENCE_THEME.menuFontColor,
    });
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!isLoading && !isMobile) {
        ScrollTrigger.create({
          id: 'experienceDetail',
          trigger: rightContainerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          pin: leftContainerRef.current,
          scrub: true,
          scroller: document?.querySelector('main'),
          invalidateOnRefresh: true,
          pinSpacing: false,
        });
      }
    });

    return () => {
      ctx.kill();
      ScrollTrigger.getById('experienceDetail')?.kill();
    };
  }, [isMobile, isLoading, windowSize.width]);

  useEffect(() => {
    updateCSSVariables(currentExperience);
    return () => {
      updateCSSVariables(DEFAULT_EXPERIENCE_THEME);
    };
  }, [currentExperience]);

  const seo = useMemo(() => {
    const description =
      currentExperience.details[0] ||
      currentExperience.desc ||
      `${currentExperience.role} at ${currentExperience.company}.`;

    return {
      title: `${currentExperience.company} - Experience | Abhay Agnihotri`,
      description: `${currentExperience.role} at ${currentExperience.company} (${currentExperience.period}): ${description}`,
      keywords: [
        currentExperience.company,
        currentExperience.role,
        'Abhay Agnihotri Experience',
        'Machine Learning Internship',
        'Data Science Experience',
        `${currentExperience.company} internship`,
      ],
      canonicalPath: `/experience/${currentExperience.id}`,
      ogImage: currentExperience.image,
      extraSchema: {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: `${currentExperience.company} — ${currentExperience.role}`,
        description,
        mainEntity: {
          '@type': 'Person',
          name: 'Abhay Agnihotri',
          jobTitle: currentExperience.role,
          worksFor: {
            '@type': 'Organization',
            name: currentExperience.company,
          },
        },
      },
    };
  }, [currentExperience]);

  return (
    <>
      <CustomHead {...seo} />
      <section className={clsx(styles.root, 'layout-grid-inner')}>
        <div ref={leftContainerRef} className={styles.leftContainer}>
          <ExperienceDetails job={currentExperience} />
        </div>
        <div ref={rightContainerRef} className={styles.rightContainer}>
          <ExperienceImages job={currentExperience} />
        </div>
      </section>
      <NextExperience
        nextExperience={
          experienceIndex === experienceList.length - 1
            ? experienceList[0]
            : experienceList[experienceIndex + 1]
        }
      />
    </>
  );
}

export async function getStaticPaths() {
  const paths = defaultExperience.map((job) => ({
    params: { id: getExperienceId(job) },
  }));
  return { paths, fallback: 'blocking' };
}

export async function getStaticProps(context) {
  const { params } = context;
  return { props: { id: params.id } };
}

export default Page;
