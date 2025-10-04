import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'MongoDB Backed',
    icon: '🗄️',
    description: (
      <>
        Chronos uses MongoDB as its persistence layer, ensuring your jobs are
        safely stored and can survive application restarts. Built for reliability
        and production use.
      </>
    ),
  },
  {
    title: 'Promise Based API',
    icon: '⚡',
    description: (
      <>
        Modern async/await support with Promise-based API. Write clean,
        maintainable code with full TypeScript support and comprehensive
        error handling.
      </>
    ),
  },
  {
    title: 'Flexible Scheduling',
    icon: '📅',
    description: (
      <>
        Schedule jobs using cron syntax, human-readable intervals, or exact dates.
        Configure priority, concurrency, and repeating patterns with ease.
      </>
    ),
  },
];

function Feature({ icon, title, description }) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <div className={styles.featureIcon}>{icon}</div>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}