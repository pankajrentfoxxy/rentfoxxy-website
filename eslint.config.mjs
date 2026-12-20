import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", "data/**", "src/themes/*/*.js", "src/themes/*/*.d.ts"] },
  // Astryx reads theme descriptors only as a static default-exported object.
  { files: ["src/themes/**/*.doc.mjs"], rules: { "import/no-anonymous-default-export": "off" } },
];
export default config;
