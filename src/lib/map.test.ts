import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createProjection, formatDuration } from './map.ts';

test('formatDuration arrondit à 5 minutes', () => {
  assert.equal(formatDuration(37), '35 min');
  assert.equal(formatDuration(58), '1 h');
  assert.equal(formatDuration(63), '1 h 05');
  assert.equal(formatDuration(134), '2 h 15');
});

test('la projection place les coins de la carte aux coins de l’image', () => {
  const { height, project } = createProjection({ west: 0, east: 2, south: 48, north: 49 }, 200);
  assert.deepEqual(project([0, 49]), [0, 0]);
  const [x, y] = project([2, 48]);
  assert.ok(Math.abs(x - 200) < 1e-9);
  assert.ok(Math.abs(y - height) < 1e-9);
});
