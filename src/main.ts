import { availablePieces, compositionText } from './composition';
import manifest from './pieces/manifest.json';
import './styles.css';

const svgNamespace = 'http://www.w3.org/2000/svg';
const bundledAssets = import.meta.glob<string>('./pieces/*.svg', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});
const assets = Object.fromEntries(
  Object.entries(bundledAssets).map(([path, url]) => [`src/${path.slice(2)}`, url]),
);

const canvas = document.querySelector<SVGSVGElement>('#house');
const description = document.querySelector('#composition-description');
const status = document.querySelector('#piece-status');

if (!canvas || !description || !status) {
  throw new Error('The composition canvas and its description are required.');
}

canvas.setAttribute('viewBox', manifest.viewBox);
const [x, y, width, height] = manifest.viewBox.trim().split(/\s+/);

const pieces = availablePieces(manifest.pieces, assets);
for (const piece of pieces) {
  const image = document.createElementNS(svgNamespace, 'image');
  image.dataset.piece = piece.id;
  image.setAttribute('href', piece.asset);
  image.setAttribute('x', x);
  image.setAttribute('y', y);
  image.setAttribute('width', width);
  image.setAttribute('height', height);
  canvas.append(image);
}

const text = compositionText(pieces, manifest.pieces.length);
description.textContent = text.description;
status.textContent = text.caption;
