import { readdirSync, readFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import { unzipSync, zipSync, type Zippable } from 'fflate'

const BRAND_DIR = join(process.cwd(), 'public/marca')
const KIT_NAME = 'barrakudes-begur-marca'

export const BRAND_KIT_URL = `/marca/${KIT_NAME}.zip`

/**
 * Zip with every logo in public/marca (sorted into svg/ and png/) and the
 * Londrina Solid font, so the bundle always matches what the page offers.
 */
export function buildBrandKit(): Uint8Array {
  const kit: Zippable = {}

  for (const file of readdirSync(BRAND_DIR)) {
    if (!file.startsWith('barrakudes-begur-logo-')) continue
    const ext = extname(file).slice(1)
    kit[`${ext}/${file}`] = readFileSync(join(BRAND_DIR, file))
  }

  const font = unzipSync(readFileSync(join(BRAND_DIR, 'londrina-solid.zip')))
  for (const [file, data] of Object.entries(font)) {
    kit[`londrina-solid/${file}`] = data
  }

  return zipSync({ [KIT_NAME]: kit })
}
