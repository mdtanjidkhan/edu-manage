/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.ibb.co.com",
        pathname: "/**",
      },
    ],
  },
  
  reactCompiler: true,
};

export default nextConfig;


