module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://abhayagnihotri.dpdns.org/',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
};


