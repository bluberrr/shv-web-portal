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
      { source: "/divisions/creative-and-arts", destination: "/divisions/creative-arts", permanent: true },
      // developer pages moved to the developer portal
      { source: "/developers", destination: "https://developers.shvgroups.com", permanent: true },
      { source: "/developers/docs", destination: "https://developers.shvgroups.com/docs", permanent: true },
      { source: "/developers/quickstart", destination: "https://developers.shvgroups.com/docs/arena/quickstart", permanent: true },
      { source: "/developers/changelog", destination: "https://developers.shvgroups.com/changelog", permanent: true },
      { source: "/developers/status", destination: "https://developers.shvgroups.com/status", permanent: true },
      { source: "/developers/early-access", destination: "https://developers.shvgroups.com/early-access", permanent: true },
      { source: "/developers/:path*", destination: "https://developers.shvgroups.com/docs", permanent: true },
    ];
  },
};

export default nextConfig;
