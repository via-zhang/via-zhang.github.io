import { TabLink } from "@/components/ui";
import { projects, site } from "@/content";
import { Honeycomb } from "./Honeycomb";
import { TypingRoles } from "./TypingRoles";

const ledProjects = projects.filter((project) => project.kind === "led");

export function Hero() {
  const intro = (
    <>
      <h1
        id="hero-title"
        className="text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        {site.author.name}
      </h1>
      <div className="mt-2">
        <TypingRoles roles={site.author.roles} />
      </div>
      <p className="mt-3 max-w-xl text-lg leading-snug text-ink-muted">
        {site.author.bio}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2 xl:justify-center">
        {site.links.map((link) => (
          <li key={link.label}>
            <TabLink
              href={link.url}
              className="inline-flex items-center rounded-full border border-line bg-paper px-4 py-1.5 text-sm font-semibold transition-colors hover:border-ink"
            >
              {link.label}
            </TabLink>
          </li>
        ))}
      </ul>
    </>
  );

  return (
    // Fills the screen below the header, with a minimum height for short landscape screens
    <section
      aria-labelledby="hero-title"
      className="flex h-[calc(100svh-var(--header-height))] min-h-[36rem] flex-col border-b border-line px-4 pt-8 pb-6 sm:px-6 xl:px-4 xl:py-6"
    >
      <Honeycomb
        projects={ledProjects}
        intro={intro}
        heading="Projects I've led"
      />
    </section>
  );
}
