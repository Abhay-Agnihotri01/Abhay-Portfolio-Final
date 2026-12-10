/* eslint-disable react/jsx-props-no-spreading */
import { useEffect, useMemo, useRef } from 'react';

import CustomHead from '@src/components/dom/CustomHead';
import NextProject from '@src/pages/projects/components/nextProject/NextProject';
import ProjectDetails from '@src/pages/projects/components/projectDetails/ProjectDetails';
import ProjectImages from '@src/pages/projects/components/projectsImages/ProjectImages';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import clsx from 'clsx';
import { gsap } from 'gsap';
import defaultProjects from '@src/constants/projects';
import styles from '@src/pages/projects/project.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useShallow } from 'zustand/react/shallow';
import { useStore } from '@src/store';
import { useWindowSize } from '@darkroom.engineering/hamo';
import usePortfolioData from '@src/hooks/usePortfolioData';

function Page({ id }) {
  const isMobile = useIsMobile();
  const rightContainerRef = useRef();
  const leftContainerRef = useRef();
  const [isLoading] = useStore(useShallow((state) => [state.isLoading]));
  const windowSize = useWindowSize();
  const { data } = usePortfolioData();
  const projectsList = data?.projects || defaultProjects;

  const projectIndex = useMemo(
    () => {
      const idx = projectsList.findIndex((project) => project.id === id);
      return idx >= 0 ? idx : 0;
    },
    [id, projectsList],
  );
  const currentProject = useMemo(() => projectsList[projectIndex] || projectsList[0], [projectsList, projectIndex]);

  const updateCSSVariables = (project) => {
    gsap.set('html', {
      '--black': project.primary,
      '--white': project.secondary,
      '--accentColor': project.accentColor,
      '--fillColor': project.fillColor,
      '--menuColor': project.menuColor,
      '--menuFontColor': project.menuFontColor,
    });
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!isLoading && !isMobile) {
        ScrollTrigger.create({
          id: 'project',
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
      ScrollTrigger.getById('project')?.kill();
    };
  }, [isMobile, isLoading, windowSize.width]);

  useEffect(() => {
    if (currentProject) {
      updateCSSVariables(currentProject);
    }
    return () => {
      updateCSSVariables({
        primary: '#28282b',
        secondary: '#f0f4f1',
        accentColor: '#f9f9f9',
        fillColor: '#f2ffbd',
        menuColor: '#28282b',
        menuFontColor: '#f0f4f1',
      });
    };
  }, [currentProject]);

  const seo = useMemo(
    () => ({
      title: `${currentProject.title} - Project Case Study | Abhay Agnihotri`,
      description: `${currentProject.title} (${currentProject.date}): ${currentProject.shortDesc || `what I built at ${currentProject.company}, key technical implementation details, and architecture.`}`,
      keywords: [
        `${currentProject.title}`,
        `${currentProject.company}`,
        `Abhay Agnihotri ${currentProject.title}`,
        `${currentProject.title} case study`,
        'Abhay Agnihotri Project',
        'Machine Learning Case Study',
        'Software Architecture',
      ],
      canonicalPath: `/projects/${currentProject.id}`,
      ogImage: currentProject.img,
      extraSchema: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: currentProject.title,
        description: currentProject.shortDesc || `${currentProject.title} project by Abhay Agnihotri`,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        image: currentProject.img,
        codeRepository: currentProject.githubLink,
        author: {
          '@type': 'Person',
          name: 'Abhay Agnihotri',
        },
      },
    }),
    [currentProject],
  );


  return (
    <>
      <CustomHead {...seo} />
      <section className={clsx(styles.root, 'layout-grid-inner')}>
        <div ref={leftContainerRef} className={styles.leftContainer}>
          <ProjectDetails project={currentProject} />
        </div>
        <div ref={rightContainerRef} className={styles.rightContainer}>
          <ProjectImages project={currentProject} />
        </div>
      </section>
      <NextProject
        nextProject={
          projectIndex === projectsList.length - 1
            ? projectsList[0]
            : projectsList[projectIndex + 1]
        }
      />
    </>
  );
}

export async function getStaticPaths() {
  const paths = defaultProjects.map((project) => ({ params: { id: project.id } }));
  return { paths, fallback: 'blocking' };
}

export async function getStaticProps(context) {
  const { params } = context;
  return { props: { id: params.id } };
}

export default Page;
