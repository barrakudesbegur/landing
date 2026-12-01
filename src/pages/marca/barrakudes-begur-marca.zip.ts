import type { APIRoute } from 'astro'
import { buildBrandKit } from '../../lib/brand-kit'

export const GET: APIRoute = () =>
  new Response(buildBrandKit() as Uint8Array<ArrayBuffer>, {
    headers: { 'Content-Type': 'application/zip' },
  })
