import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { site } from "@/content/site";
import { Contact } from "@/components/contact";
import { BottomNav } from "@/components/bottom-nav";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: site.metaTitle, template: `%s — ${site.name}` },
  description: site.metaDescription,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The inline script adds `js` before paint, so scroll reveals only hide content when JS will run them.
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <main>{children}</main>
        <Contact />
        <BottomNav />
      </body>
    </html>
  );
}
