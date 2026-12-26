import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const source = new URL('../house-puzzle.json', import.meta.url);
const output = new URL('../src/pieces/', import.meta.url);
const { viewBox, pieces } = JSON.parse(readFileSync(source, 'utf8'));

const projection = {
  viewBox,
  pieces: pieces.map(({ id, path, layer }) => ({ id, path, layer })),
};

mkdirSync(output, { recursive: true });
writeFileSync(new URL('manifest.json', output), JSON.stringify(projection, null, 2) + '\n');
