import type { Metadata } from "next";
import { Picture } from "@/components/Picture";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";
import { largestImageUrl } from "@/content/media";
import { themeInitScript } from "@/lib/theme";
import { newsreader, publicSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.title}` },
  description: site.description,
  icons: { icon: largestImageUrl(site.favicon) },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    type: "website",
    images: [largestImageUrl(site.logo)],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The theme script may set data-theme before React loads, so React should not warn about it
    <html
      lang="en-US"
      className={`${newsreader.variable} ${publicSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-on-navy"
        >
          Skip to content
        </a>
        <SiteHeader
          brand={
            <>
              <Picture
                media={site.logo}
                alt=""
                sizes="2.25rem"
                priority
                className="size-9"
              />
              {site.title}
            </>
          }
        />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
