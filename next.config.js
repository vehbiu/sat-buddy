/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
    typescript: {
        ignoreBuildErrors: true,
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
    reactStrictMode: true,
    poweredByHeader: false,
    assetPrefix: "",
    experimental: {
        reactCompiler: true,
        serverActions: {
            bodySizeLimit: "2mb",
        },
    },
    generateBuildId: () => crypto.randomUUID() + "-" + crypto.randomUUID(),
};

export default config;