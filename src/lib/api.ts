import { NextResponse } from 'next/server'

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export function apiJson(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers })
}

export function apiOptions() {
  return new NextResponse(null, { status: 204, headers })
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

export function readLines(value: unknown): { slug: string; quantity: number }[] | null {
  if (!Array.isArray(value)) return null
  const lines: { slug: string; quantity: number }[] = []
  for (const item of value) {
    if (!isRecord(item) || typeof item.slug !== 'string' || typeof item.quantity !== 'number') {
      return null
    }
    lines.push({ slug: item.slug, quantity: item.quantity })
  }
  return lines
}

export function readString(value: unknown): string | null {
  return typeof value === 'string' ? value : null
}
