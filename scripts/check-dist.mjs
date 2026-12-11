import { rmSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { checkFileCount, HOSTED_IMAGE_FOLDERS, listFiles, pagesFiles } from './dist-files.mjs'

// Último paso del build. Con VITE_IMAGES_URL (producción), quita de dist las imágenes de fichas,
// que se sirven desde R2. Siempre cuenta lo que iría a Pages y falla si pasa del umbral

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')

if (process.env.VITE_IMAGES_URL) {
  for (const folder of HOSTED_IMAGE_FOLDERS) {
    rmSync(join(DIST, 'images', folder), { recursive: true, force: true })
  }
}

const count = pagesFiles(listFiles(DIST)).length
const problem = checkFileCount(count)
if (problem) {
  console.error(`✗ ${problem}`)
  process.exit(1)
}
console.log(`✓ ${count.toLocaleString('es-ES')} ficheros para Pages`)
