import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createProjection } from './map.ts';

test('la projection place les coins de la carte aux coins de l’image', () => {
  const { height, project } = createProjection({ west: 0, east: 2, south: 48, north: 49 }, 200);
  assert.deepEqual(project([0, 49]), [0, 0]);
  const [x, y] = project([2, 48]);
  assert.ok(Math.abs(x - 200) < 1e-9);
  assert.ok(Math.abs(y - height) < 1e-9);
});
