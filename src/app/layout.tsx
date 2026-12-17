import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://farmsave-africa.vercel.app"),
  title: { default: "FarmSave Africa — Less Waste, More Income", template: "%s | FarmSave Africa" },
  description: "FarmSave Africa helps farmers manage harvests, reduce avoidable post-harvest losses and connect with buyers. Rooted in the Kasese District pilot in Uganda.",
  openGraph: {
    type: "website",
    siteName: "FarmSave Africa",
    title: "FarmSave Africa — Less Waste, More Income",
    description: "Save more harvest, reach more buyers and earn more with practical farm records and market connections.",
    images: [{ url: "/farmsave-homepage.png", width: 1200, height: 630, alt: "FarmSave Africa agricultural community" }]
  },
  twitter: { card: "summary_large_image", title: "FarmSave Africa — Less Waste, More Income", description: "Practical harvest support and market connections, rooted in Kasese District, Uganda.", images: ["/farmsave-homepage.png"] }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider><a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-4">Skip to content</a>{children}</ThemeProvider></body></html>;
}
