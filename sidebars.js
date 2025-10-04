/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'getting-started/installation',
        'getting-started/quick-start',
        'getting-started/basic-concepts',
      ],
    },
    {
      type: 'category',
      label: 'API Reference',
      items: [
        'api/configuration',
        'api/events',
        'api/database-setup',
      ],
    },
    {
      type: 'category',
      label: 'Job Management',
      items: [
        'jobs/defining-jobs',
        'jobs/creating-jobs',
        'jobs/managing-jobs',
      ],
    },
    {
      type: 'category',
      label: 'Advanced Features',
      items: [
        'advanced/job-lifecycle',
        'advanced/multiple-processors',
        'advanced/performance',
        'advanced/debugging',
        'advanced/sandboxed-workers',
      ],
    },
    {
      type: 'category',
      label: 'Examples',
      items: [
        'examples/basic-usage',
      ],
    },
    {
      type: 'category',
      label: 'FAQ',
      items: [
        'faq/frequently-asked-questions',
      ],
    },
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

module.exports = sidebars;