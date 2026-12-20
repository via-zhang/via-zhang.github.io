import type { CSSProperties, ReactNode } from "react";
import { Picture } from "@/components/Picture";
import type { Project } from "@/content/schema";
import { projectAnchor } from "@/lib/navigation";
import { LAYOUTS, type LayoutName, cellPositions, holeBox } from "./layout";
import styles from "./honeycomb.module.css";
import { TapToReveal } from "./TapToReveal";

const layoutNames = Object.keys(LAYOUTS) as LayoutName[];
const positions = Object.fromEntries(
  layoutNames.map((name) => [name, cellPositions(LAYOUTS[name])]),
) as Record<LayoutName, ReturnType<typeof cellPositions>>;

// The most cells any layout has; projects past this number are not shown in the hero
const cellTotal = Math.max(
  ...layoutNames.map((name) => positions[name].length),
);

const percent = (value: number) => `${value * 100}%`;

// Where the intro sits in a layout's hole, as percentages of the honeycomb
function holePosition(name: LayoutName) {
  const layout = LAYOUTS[name];
  const hole = holeBox(layout);
  if (!hole) return [];
  const stack = (layout.rows - 1) * 0.75 + 1;
  return [
    [`--hole-left-${name}`, percent(hole.x / (layout.columns + 0.5))],
    [`--hole-width-${name}`, percent(hole.width / (layout.columns + 0.5))],
    // The box runs from the lowest point of the row above to the highest point of the row below
    [`--hole-top-${name}`, percent((hole.y * 0.75 + 0.25) / stack)],
    [`--hole-height-${name}`, percent((hole.height * 0.75 - 0.25) / stack)],
  ];
}

// Columns, rows and hole of every layout, as CSS variables on the stage
const stageStyle = Object.fromEntries(
  layoutNames.flatMap((name) => [
    [`--cols-${name}`, LAYOUTS[name].columns],
    [`--rows-${name}`, LAYOUTS[name].rows],
    ...holePosition(name),
  ]),
) as CSSProperties;

// Position of cell `index` in every layout, as CSS variables
function cellStyle(index: number): CSSProperties {
  return Object.fromEntries(
    layoutNames.flatMap((name) => {
      const position = positions[name][index];
      return [
        [`--x-${name}`, position?.x ?? 0],
        [`--y-${name}`, position?.y ?? 0],
        // Layouts with fewer cells hide the rest
        [`--display-${name}`, position ? "block" : "none"],
      ];
    }),
  ) as CSSProperties;
}

const HEXAGON_POINTS = "50,0 100,25 100,75 50,100 0,75 0,25";

type HoneycombProps = {
  projects: Project[];
  // Shown above the honeycomb, or in its hole on layouts that have one
  intro: ReactNode;
  // Heading for screen readers, read before the list
  heading: string;
};

export function Honeycomb({ projects, intro, heading }: HoneycombProps) {
  const shown = projects.slice(0, cellTotal);
  const emptyCells = cellTotal - shown.length;

  return (
    <TapToReveal className={styles.fill}>
      <div className={styles.stage} style={stageStyle}>
        <div className={styles.intro}>{intro}</div>
        <h2 className="sr-only">{heading}</h2>
        <div className={styles.frame}>
          <ul className={styles.grid}>
            {shown.map((project, index) => (
              <li
                key={project.slug}
                className={styles.cell}
                style={cellStyle(index)}
              >
                {/* Jumps to the project's card in the Projects section */}
                <a
                  href={`#${projectAnchor(project.slug)}`}
                  data-hex
                  className={`${styles.link} absolute inset-0`}
                  aria-describedby={`hex-${project.slug}-blurb`}
                >
                  <span className={styles.hexagon}>
                    <Picture
                      media={project.image}
                      alt=""
                      sizes="(min-width: 40rem) 20vw, 30vw"
                    />
                    <span className={styles.overlay}>
                      <span className={styles.title}>{project.name}</span>
                      <span className={styles.open}>
                        See details<span aria-hidden="true"> ↓</span>
                      </span>
                    </span>
                  </span>
                </a>
                {/* The blurb is read by screen readers as the link's description */}
                <span id={`hex-${project.slug}-blurb`} className="sr-only">
                  {project.blurb}
                </span>
              </li>
            ))}
            {Array.from({ length: emptyCells }, (_, i) => (
              <li
                key={`empty-${i}`}
                aria-hidden="true"
                className={`${styles.cell} ${styles.empty}`}
                style={cellStyle(shown.length + i)}
              >
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polygon
                    points={HEXAGON_POINTS}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </TapToReveal>
  );
}
