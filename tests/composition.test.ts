import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import contract from '../house-puzzle.json';
import { availablePieces, compositionText } from '../src/composition';
import inventory from '../src/pieces/manifest.json';

const idOrder = ['walls', 'roof', 'door', 'window'];

describe('composition contract', () => {
  it('projects only render data from the root manifest', () => {
    expect(inventory).toEqual({
      viewBox: '0 0 320 320',
      pieces: contract.pieces.map(({ id, path, layer }) => ({ id, path, layer })),
    });
    expect(inventory.pieces.map((piece) => piece.id)).toEqual(idOrder);
    expect(inventory.pieces.map((piece) => piece.layer)).toEqual([0, 1, 2, 3]);
  });

  it('omits missing assets and sorts the supplied pieces by layer', () => {
    const shuffledPieces = [...inventory.pieces].reverse();
    const [walls, roof, door, window] = inventory.pieces;

    expect(availablePieces(shuffledPieces, {})).toEqual([]);

    const partial = { [window.path]: '/window.svg', [roof.path]: '/roof.svg' };
    expect(availablePieces(shuffledPieces, partial).map((piece) => piece.id)).toEqual(['roof', 'window']);

    const full = { ...partial, [walls.path]: '/walls.svg', [door.path]: '/door.svg' };
    expect(availablePieces(shuffledPieces, full).map((piece) => piece.id)).toEqual(idOrder);
  });

  it('describes the actual empty, partial and complete assemblies', () => {
    expect(compositionText([], 4)).toEqual({
      caption: 'No house pieces are available yet.',
      description: 'Empty canvas. No house pieces are available yet.',
    });
    expect(compositionText(inventory.pieces.slice(0, 2), 4).description).toBe('Partial house showing walls and roof.');
    expect(compositionText(inventory.pieces, 4).description).toBe('Complete house showing walls, roof, door, and window.');
  });

  it('checks the shared viewBox and agreed geometry of each real asset present', () => {
    const approvedGeometry: Record<string, string> = {
      walls: '<rect x="72" y="142" width="176" height="130"',
      roof: '<polygon points="46,143 160,50 274,143"',
      door: '<rect x="145" y="203" width="42" height="69"',
      window: '<rect x="93" y="170" width="40" height="40"',
    };

    for (const piece of inventory.pieces) {
      const asset = new URL(`../${piece.path}`, import.meta.url);
      if (!existsSync(asset)) continue;

      const svg = readFileSync(asset, 'utf8');
      expect(svg).toContain(`viewBox="${inventory.viewBox}"`);
      expect(svg).toContain(approvedGeometry[piece.id]);
    }
  });
});
