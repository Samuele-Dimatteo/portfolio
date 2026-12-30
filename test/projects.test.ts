import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pickFeatured } from '../src/lib/projects.ts';

const project = (order: number, featured = true) => ({ data: { order, featured } });

test('pickFeatured returns the first three featured projects by order', () => {
  const picked = pickFeatured([project(3), project(4), project(1), project(0, false), project(2)]);
  assert.deepEqual(picked.map((p) => p.data.order), [1, 2, 3]);
});
