import { useEffect, useRef } from 'react';

import ButtonLink from '@src/components/animationComponents/buttonLink/Index';
/* eslint-disable react/no-array-index-key */
import clsx from 'clsx';
import styles from '@src/pages/projects/components/projectDetails/styles/projectDetails.module.scss';

function ProjectDetails({ project }) {
  const descRef = useRef();

  // Only hand wheel events to the description when it actually overflows.
  // Otherwise `data-lenis-prevent` would stop the page from scrolling while
  // the cursor sits over the (pinned) details panel.
  useEffect(() => {
    const el = descRef.current;
    if (!el) return undefined;

    const sync = () => {
      if (el.scrollHeight > el.clientHeight + 1) {
        el.setAttribute('data-lenis-prevent', '');
      } else {
        el.removeAttribute('data-lenis-prevent');
      }
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, [project]);

  return (
    <div className={styles.root}>
      <h3 className={clsx(styles.title, 'h3')}>{project.title}</h3>
      <h4 className={clsx(styles.date, 'h4')}>({project.date})</h4>
      <div className={styles.others}>
        <div className={styles.desc} ref={descRef}>
          {project.desc.map((des, index) => (
            <div className="p-l" key={`${project.title}-${index}`}>
              {des}
            </div>
          ))}
        </div>
        {project.liveLink || project.githubLink ? (
          <div className={styles.buttonContainer}>
            {project.liveLink ? (
              <ButtonLink
                target
                href={project.liveLink}
                label="VISIT LIVE SITE"
                ariaLabel={`Visit the live ${project.title} site`}
              />
            ) : null}
            {project.githubLink ? (
              <ButtonLink
                target
                href={project.githubLink}
                label="VIEW GITHUB"
                ariaLabel={`View ${project.title} source code on GitHub`}
              />
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
export default ProjectDetails;
