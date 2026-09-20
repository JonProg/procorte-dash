import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "https://tjecqszqsgpqrytlkjeq.supabase.co",
            },
        ],
    },
};

export default nextConfig;