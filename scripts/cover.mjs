import { readFile } from 'node:fs/promises';

// Trim blank print margins from the page-one raster before encoding the cover.
export async function prepareCover(run, input, raster, output) {
  run('pdftoppm', ['-f', '1', '-l', '1', '-singlefile', '-scale-to-x', '1000', '-scale-to-y', '-1', input, raster]);
  const ppm = await readFile(raster + '.ppm');
  const header = /^P6\n(\d+) (\d+)\n255\n/.exec(ppm.toString('ascii', 0, 40));
  if (!header) throw new Error('Unexpected cover raster format.');
  const width = Number(header[1]);
  const height = Number(header[2]);
  let left = width;
  let top = height;
  let right = -1;
  let bottom = -1;
  let pixel = header[0].length;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++, pixel += 3) {
      if (Math.min(ppm[pixel], ppm[pixel + 1], ppm[pixel + 2]) >= 240) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  const crop = [];
  if (right >= left && bottom >= top) {
    // Preserve broad white areas on covers whose artwork is deliberately sparse.
    const horizontalLimit = Math.floor(width * .06);
    const verticalLimit = Math.floor(height * .06);
    left = Math.min(left, horizontalLimit);
    top = Math.min(top, verticalLimit);
    right = Math.max(right, width - horizontalLimit - 1);
    bottom = Math.max(bottom, height - verticalLimit - 1);
    crop.push('-crop', String(left), String(top), String(right - left + 1), String(bottom - top + 1));
  }
  run('cwebp', ['-quiet', '-q', '85', ...crop, '-resize', '900', '0', raster + '.ppm', '-o', output]);
  const info = run('webpinfo', [output]);
  const coverWidth = Number(info.match(/Width:\s+(\d+)/)?.[1]);
  const coverHeight = Number(info.match(/Height:\s+(\d+)/)?.[1]);
  if (!coverWidth || !coverHeight) throw new Error('Cannot determine cover dimensions.');
  return { coverWidth, coverHeight };
}
