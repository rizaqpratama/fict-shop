import type { Category, Palette } from '../types.ts'

export function StillLife({
  category,
  palette,
}: {
  category: Category
  palette: Palette
}) {
  return (
    <svg className="still-life" viewBox="0 0 200 240" aria-hidden="true">
      <rect width="200" height="240" fill={palette.b} />
      {category === 'Ceramics' && <Bowl palette={palette} />}
      {category === 'Textiles' && <Cloth palette={palette} />}
      {category === 'Lighting' && <Lamp palette={palette} />}
      {category === 'Objects' && <ObjectShape palette={palette} />}
    </svg>
  )
}

function Bowl({ palette }: { palette: Palette }) {
  return (
    <>
      <ellipse cx="100" cy="168" rx="58" ry="14" fill={palette.c} opacity="0.7" />
      <path d="M46 150c2 34 24 52 54 52s52-18 54-52c-8 16-28 26-54 26s-46-10-54-26z" fill={palette.a} />
      <path d="M48 148c8-46 24-70 52-70s44 24 52 70c-10-18-28-28-52-28s-42 10-52 28z" fill={palette.a} />
      <ellipse cx="100" cy="148" rx="40" ry="10" fill={palette.c} />
    </>
  )
}

function Cloth({ palette }: { palette: Palette }) {
  return (
    <>
      <path d="M36 150c18-28 36-20 54-34 16 18 34 10 58-8 10 22 16 48 8 70-22 8-48 4-70 10-22 6-40-8-50-38z" fill={palette.a} />
      <path d="M48 168c20-16 36-6 52-18 14 14 30 8 46-4 6 16 4 32-4 44-20 6-40 2-58 8-16 4-30-10-36-30z" fill={palette.c} />
    </>
  )
}

function Lamp({ palette }: { palette: Palette }) {
  return (
    <>
      <path d="M58 118h84l-12 46H70z" fill={palette.a} />
      <rect x="94" y="164" width="12" height="36" fill={palette.c} />
      <rect x="72" y="198" width="56" height="8" fill={palette.c} />
      <circle cx="118" cy="96" r="6" fill={palette.c} />
    </>
  )
}

function ObjectShape({ palette }: { palette: Palette }) {
  return (
    <>
      <rect x="48" y="92" width="104" height="78" fill={palette.a} />
      <rect x="48" y="92" width="104" height="16" fill={palette.c} />
      <rect x="92" y="78" width="16" height="14" fill={palette.c} />
    </>
  )
}
