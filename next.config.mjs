/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    remotePatterns: [
      new URL(
        "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/nike/**"
      ),
      new URL(
        "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/adidas/**"
      ),
      new URL(
        "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/puma/**"
      ),
      new URL(
        "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/new_balance/**"
      ),
      new URL(
        "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/reebok/**"
      ),
      new URL(
        "https://pztmqhebaevengyfzwbb.supabase.co/storage/v1/object/public/Testimg/**"
      ),
    ],
  },
};

export default nextConfig;
