const PALETTES = {
  purple:  { light: '#d0b4e8', main: '#a683cf', dark: '#7a569f' },
  sakura:  { light: '#f7c8da', main: '#e89bb8', dark: '#c47192' },
  dusk:    { light: '#e2bfd6', main: '#b891bc', dark: '#8d6a9c' },
  amber:   { light: '#f6c87a', main: '#e89c40', dark: '#b4731d' },
  celadon: { light: '#bedbc3', main: '#87b996', dark: '#5d9272' }
}

const TRUNK_LIGHT = '#8a6447'
const TRUNK_DARK = '#5e4130'

const COLS = 13
const CANOPY_ROWS = 8
const TRUNK_ROWS = 3
const ROWS = CANOPY_ROWS + TRUNK_ROWS

const CANOPY_CX = 6
const CANOPY_CY = 3.6
const OUTER_R = 4.7
const HIGHLIGHT_X = 4.2
const HIGHLIGHT_Y = 2.1
const SHADOW_X = 8.2
const SHADOW_Y = 5.4
const HIGHLIGHT_R = 2.4
const SHADOW_R = 2.6

function buildCells(palette) {
  const cells = []
  for (let r = 0; r < CANOPY_ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const d = Math.hypot(c - CANOPY_CX, r - CANOPY_CY)
      if (d > OUTER_R) continue
      const dl = Math.hypot(c - HIGHLIGHT_X, r - HIGHLIGHT_Y)
      const ds = Math.hypot(c - SHADOW_X, r - SHADOW_Y)
      let color = palette.main
      if (dl < HIGHLIGHT_R) color = palette.light
      else if (ds < SHADOW_R) color = palette.dark
      cells.push({ x: c, y: r, color })
    }
  }
  for (let r = CANOPY_ROWS; r < CANOPY_ROWS + TRUNK_ROWS; r++) {
    cells.push({ x: 5, y: r, color: TRUNK_LIGHT })
    cells.push({ x: 6, y: r, color: TRUNK_DARK })
  }
  const petals = [
    { x: 1, y: ROWS - 1 },
    { x: 3, y: ROWS - 1 },
    { x: 8, y: ROWS - 2 },
    { x: 9, y: ROWS - 1 },
    { x: 11, y: ROWS - 1 }
  ]
  petals.forEach(({ x, y }) => cells.push({ x, y, color: palette.main }))
  return cells
}

export default function PixelTree({ palette = 'sakura', label, className = '' }) {
  const colors = PALETTES[palette] ?? PALETTES.sakura
  const cells = buildCells(colors)
  return (
    <figure className={`pixel-tree-wrap ${className}`.trim()}>
      <svg
        className={`pixel-tree pixel-tree-${palette}`}
        viewBox={`0 0 ${COLS} ${ROWS}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label={label ?? `${palette} tree`}
      >
        {cells.map((cell, i) => (
          <rect key={i} x={cell.x} y={cell.y} width="1" height="1" fill={cell.color} />
        ))}
      </svg>
      {label && <figcaption className="pixel-tree-caption">{label}</figcaption>}
    </figure>
  )
}

export const TREE_PALETTES = Object.keys(PALETTES)
