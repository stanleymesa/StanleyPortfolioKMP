import { expect, test } from 'vitest';
import webPackage from '../package.json';
import config from '../firebase.json';

const header = (source: string, key: string) =>
  config.hosting.headers.find((it) => it.source === source)?.headers.find((it) => it.key === key)?.value;

test('publishing changes only the website', () => {
  expect(webPackage.scripts.deploy).toContain('--only hosting');
  expect(config.hosting.public).toBe('dist');
});

test('a new version shows up at once, and only files with a hash in their name are kept', () => {
  expect(header('**', 'Cache-Control')).toBe('no-cache');
  // One star leaves out assets/files, where the resume is. When two rules fit, Firebase uses the last one.
  expect(header('/assets/*', 'Cache-Control')).toContain('immutable');
  expect(config.hosting.headers.map((it) => it.source)).toEqual(['**', '/assets/*']);
});
