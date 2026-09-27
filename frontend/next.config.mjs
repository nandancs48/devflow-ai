/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/workspace', destination: '/workspaces', permanent: true },
      { source: '/project', destination: '/projects', permanent: true },
      { source: '/task', destination: '/tasks', permanent: true },
      { source: '/notification', destination: '/notifications', permanent: true },
      { source: '/setting', destination: '/settings', permanent: true },
      { source: '/home', destination: '/dashboard', permanent: true },
      { source: '/kanban', destination: '/projects', permanent: true },
      { source: '/board', destination: '/projects', permanent: true },
    ];
  },
};

export default nextConfig;
