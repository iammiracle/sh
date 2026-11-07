const siteUrl = process.env.NEXT_PUBLIC_PRODUCTION_URL;

module.exports = {
  siteUrl,
  outDir: 'out',
  generateRobotsTxt: true,
  exclude: ['/business', '/phone-verification'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],

    additionalPaths: async (config) => [
      await config.transform(config, "/"),
    ],

  },


};
