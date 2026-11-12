import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeScript } from "@/components/theme/ThemeScript";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://frogdev.vercel.app"),
  title: {
    default: "Frogdev — Ngoding yang terasa lebih tenang",
    template: "%s — Frogdev",
  },
  description:
    "Web IDE untuk web design: editor, pratinjau, terminal, dan radio lo-fi dalam satu tab. Tanpa instalasi. Cozy worker, better work.",
  applicationName: "Frogdev",
  keywords: ["web ide", "editor online", "lo-fi", "pomodoro", "everforest", "frogdev"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Frogdev",
    title: "Frogdev — Ngoding yang terasa lebih tenang",
    description:
      "Editor, pratinjau, terminal, dan radio lo-fi dalam satu tab. Tanpa instalasi.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frogdev — Ngoding yang terasa lebih tenang",
    description: "Editor, pratinjau, terminal, dan radio lo-fi dalam satu tab.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-theme="everforest-dark"
      className={`${inter.variable} ${jetbrains.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
