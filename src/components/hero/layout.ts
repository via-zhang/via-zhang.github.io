// Honeycomb layouts for each screen size.
// Cells are pointy-top hexagons in rows; odd rows shift right by half a cell.
// A "hole" leaves room for the bio in the middle of the honeycomb.

// The empty columns in each row of the hole, keyed by row number
export type Hole = Record<number, { from: number; to: number }>;

export type HoneycombLayout = {
  columns: number;
  rows: number;
  hole?: Hole;
};

// Keys match the Tailwind breakpoints the layouts switch at.
// Below xl the bio sits above three full rows; projects past the last cell are not shown.
export const LAYOUTS = {
  base: { columns: 3, rows: 3 },
  sm: { columns: 4, rows: 3 },
  md: { columns: 5, rows: 3 },
  lg: { columns: 6, rows: 3 },
  // Large desktops: the bio sits in a three-row hole in the middle.
  // Shifted rows (odd) start half a cell further right, so both edges line up.
  xl: {
    columns: 7,
    rows: 5,
    hole: {
      1: { from: 2, to: 4 },
      2: { from: 2, to: 4 },
      3: { from: 2, to: 4 },
    },
  },
} satisfies Record<string, HoneycombLayout>;

export type LayoutName = keyof typeof LAYOUTS;

// Position of a cell, in cell widths (x) and rows (y)
export type CellPosition = { x: number; y: number };

// Horizontal shift of a row, in cell widths
const rowShift = (row: number) => (row % 2) * 0.5;

// Positions of every cell outside the hole, in reading order
export function cellPositions({
  columns,
  rows,
  hole,
}: HoneycombLayout): CellPosition[] {
  const positions: CellPosition[] = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const gap = hole?.[row];
      const inHole = gap && column >= gap.from && column <= gap.to;
      if (!inHole) positions.push({ x: column + rowShift(row), y: row });
    }
  }
  return positions;
}

// The rectangle that is empty in every row of the hole, in cell widths (x, width) and rows (y, height)
export function holeBox({ hole }: HoneycombLayout) {
  if (!hole) return undefined;
  const rows = Object.keys(hole).map(Number);
  const left = Math.max(...rows.map((row) => hole[row].from + rowShift(row)));
  const right = Math.min(
    ...rows.map((row) => hole[row].to + 1 + rowShift(row)),
  );
  return {
    x: left,
    width: right - left,
    y: Math.min(...rows),
    height: rows.length,
  };
}
