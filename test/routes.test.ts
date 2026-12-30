import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routes, pathFor } from '../src/i18n/routes.ts';

test('every route has the path listed in the brief', () => {
  assert.deepEqual(
    Object.keys(routes).map((r) => [pathFor(r as keyof typeof routes, 'it'), pathFor(r as keyof typeof routes, 'en')]),
    [
      ['/', '/en/'],
      ['/chi-sono', '/en/about'],
      ['/progetti', '/en/projects'],
      ['/servizi', '/en/services'],
      ['/contatti', '/en/contact'],
      ['/privacy', '/en/privacy'],
    ],
  );
});
