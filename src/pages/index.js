import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <img 
          src="https://rag-bot-prod.s3.eu-west-1.amazonaws.com/Gemini_Generated_Image_6rtujy6rtujy6rtu.png" 
          alt="Chronos" 
          width="200" 
          height="200" 
          style={{marginBottom: '2rem'}}
        />
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Get Started - 5min ⏱️
          </Link>
          <Link
            className="button button--primary button--lg"
            to="/docs/getting-started/quick-start">
            Quick Start Guide
          </Link>
        </div>
        <div style={{marginTop: '2rem'}}>
          <img src="https://img.shields.io/npm/v/chronos-jobs.svg" alt="NPM Version" className={styles.badge} />
          <img src="https://img.shields.io/npm/dm/chronos-jobs.svg" alt="NPM Downloads" className={styles.badge} />
          <img src="https://img.shields.io/npm/l/chronos-jobs.svg" alt="License" className={styles.badge} />
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="A light-weight job scheduling library for Node.js with MongoDB backing">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}