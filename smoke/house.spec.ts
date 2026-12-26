import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import type { Piece } from '../src/composition';

const contract: { viewBox: string; pieces: Piece[] } = JSON.parse(
  readFileSync(new URL('../house-puzzle.json', import.meta.url), 'utf8'),
);

const available = contract.pieces.filter((piece) => existsSync(new URL(`../${piece.path}`, import.meta.url)));

test('serves the current composition on an accessible responsive canvas', async ({ page }) => {
  await page.goto('/');
  const canvas = page.getByRole('img', { name: 'House composition' });
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveAttribute('viewBox', contract.viewBox);
  await expect(canvas).toHaveAccessibleDescription(/^(Empty canvas|Partial house|Complete house)/);

  const images = canvas.locator('image');
  await expect(images).toHaveCount(available.length);

  const status = available.length === 0
    ? 'No house pieces are available yet.'
    : `${available.length} of ${contract.pieces.length} house pieces available.`;
  await expect(page.locator('figcaption')).toHaveText(status);

  for (const [index, piece] of available.entries()) {
    const image = images.nth(index);
    await expect(image).toHaveAttribute('data-piece', piece.id);
    const href = await image.getAttribute('href');
    expect(href).toBeTruthy();
    const response = await page.request.get(new URL(href!, page.url()).href);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('image/svg+xml');
  }

  const bounds = await canvas.boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds!.width).toBeCloseTo(bounds!.height, 0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
});
