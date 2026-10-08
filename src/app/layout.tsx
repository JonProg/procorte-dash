import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { QueryProvider } from "../providers/query-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
import { AuthProvider } from "@/providers/auth-context";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ProCorte",
  description: "Dashboard para barbearias",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-br"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          <AuthProvider>
              {children}
          </AuthProvider>
          <Toaster
              theme="dark"
              richColors
              position="top-right"
              duration={2500}
              toastOptions={{
                  classNames: {
                      toast: `
                          w-[15px]
                          min-h-0
                          cursor-pointer
                          bg-[#090909]
                          border-neutral-800
                          text-white
                          px-4
                          py-3
                      `,
                      title: "text-sm font-semibold text-white",
                      description: "mt-0.5 text-xs text-neutral-400",
                  },
              }}
          />
        </QueryProvider>
      </body>
    </html>
  );
}
