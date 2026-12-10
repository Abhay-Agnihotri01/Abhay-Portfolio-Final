/* eslint-disable react/no-array-index-key */
import clsx from 'clsx';
import styles from '@src/pages/experience/components/experienceDetails/styles/experienceDetails.module.scss';

function ExperienceDetails({ job }) {
  return (
    <div className={styles.root}>
      <h3 className={clsx(styles.title, 'h3')}>{job.company}</h3>
      <h4 className={clsx(styles.role, 'h4')}>{job.role}</h4>
      <div className={styles.meta}>
        <div className={clsx(styles.period, 'p-x')}>{job.period}</div>
        <div className={clsx(styles.location, 'p-x')}>{job.location}</div>
      </div>
      <div className={styles.others}>
        <div className={styles.desc}>
          {job.details.map((detail, index) => (
            <div className="p-l" key={`${job.id}-detail-${index}`}>
              {detail}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ExperienceDetails;
