import Link from "next/link";

// Sends visitors from an old Hugo URL to its new page.
// GitHub Pages has no server redirects, so the page refreshes to the new URL, with a link as a fallback.
export function Redirect({ to }: { to: string }) {
  return (
    <div className="mx-auto max-w-(--container-page) px-4 py-14 sm:px-6">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <link rel="canonical" href={to} />
      <p>
        This page has moved to{" "}
        <Link href={to} className="font-medium underline underline-offset-4">
          {to}
        </Link>
        .
      </p>
    </div>
  );
}

// Old URLs stay out of search results
export const redirectMetadata = {
  title: "Page moved",
  robots: { index: false },
};
