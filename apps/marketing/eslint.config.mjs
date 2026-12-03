import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextCoreWebVitals,
  {
    ignores: [".next/**", "out/**", "node_modules/**", "public/**", "next-env.d.ts"],
  },
  {
    // This app is a static export with `images.unoptimized: true`, so
    // `next/image` adds no optimization over a plain <img> element.
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
];

export default eslintConfig;
