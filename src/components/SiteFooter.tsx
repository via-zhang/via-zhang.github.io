import { TabLink } from "@/components/ui";
import { site } from "@/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line print:hidden">
      <div className="mx-auto flex max-w-(--container-page) flex-col gap-4 px-4 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {site.author.name}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {site.links.map((link) => (
            <li key={link.label}>
              <TabLink href={link.url} className="hover:text-ink">
                {link.label}
              </TabLink>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
