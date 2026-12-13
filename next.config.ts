import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/team.html", destination: "/team", permanent: true },
      { source: "/projects.html", destination: "/projects", permanent: true },
      { source: "/gallery.html", destination: "/gallery", permanent: true },
      { source: "/volunteer.html", destination: "/volunteer", permanent: true },
      { source: "/donate.html", destination: "/donate", permanent: true },
      { source: "/download.html", destination: "/download", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/admin.html", destination: "/admin", permanent: true },
    ];
  },
};

export default nextConfig;
