/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets the dev server be previewed through a Cloudflare quick tunnel.
  // Without this Next blocks the JS chunks from non-localhost origins,
  // the page never hydrates, and the fade-in wrapper stays at opacity 0 (black screen).
  allowedDevOrigins: ["*.trycloudflare.com"],
};

export default nextConfig;
