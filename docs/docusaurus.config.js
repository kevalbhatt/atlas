// @ts-check

const config = {
  title: 'Apache Atlas',
  tagline: 'Data Governance and Metadata framework for Hadoop',
  favicon: 'images/favicon.ico',

  url: 'https://atlas.apache.org',
  baseUrl: '/',

  organizationName: 'apache',
  projectName: 'atlas',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  staticDirectories: ['src/resources'],

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'src/documents',
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/apache/atlas/tree/master/docs/',
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'Apache Atlas',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'atlasSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://github.com/apache/atlas',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Community',
          items: [
            { label: 'Mailing Lists', to: '/Project-Info/MailingLists' },
            { label: 'Issue Tracker', to: '/Project-Info/IssueTracking' },
          ],
        },
        {
          title: 'More',
          items: [{ label: 'GitHub', href: 'https://github.com/apache/atlas' }],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Apache Software Foundation`,
    },
    prism: {
      theme: require('prism-react-renderer').themes.github,
      darkTheme: require('prism-react-renderer').themes.dracula,
    },
  },
};

module.exports = config;
