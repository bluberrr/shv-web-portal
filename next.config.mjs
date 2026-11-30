/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Remove this whole block or set it to false:
  // experimental: {
  //   typedRoutes: true,
  // },
  async redirects() {
    return [
      // the space division became Apeiron; robotics has its own page; defense was dropped
      { source: "/divisions/space-defense-robotics", destination: "/divisions/apeiron", permanent: true },
    ];
  },
};

export default nextConfig;
