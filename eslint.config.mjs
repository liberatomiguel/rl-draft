import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Links must go through AppLink (intent-only prefetch). Next 16's default
  // viewport prefetch costs ~5 requests per visible link in the static export.
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/components/ui/AppLink.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "next/link",
              message: "Use AppLink from @/components/ui/AppLink (intent-only prefetch).",
            },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // wrangler dev scratch output
    ".wrangler/**",
    // The built match viewer bundle (minified, made in rocket-draft-match-viewer)
    "public/match-viewer/**",
    // The player career's prebuilt 3D: the garage (rocket-draft-garage) and the room (room3d/)
    "public/garage/**",
    "public/room/**",
    // Claude Code session worktrees (full repo copies, git-ignored) — linting them
    // multiplied the problem count by ~100 while a parallel session was open.
    ".claude/**",
    // The rooms Worker's generated runtime types (`wrangler types`, git-ignored)
    "workers/**/worker-configuration.d.ts",
    "workers/**/.wrangler/**",
  ]),
]);

export default eslintConfig;
