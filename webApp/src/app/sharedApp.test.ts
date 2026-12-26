import { expect, test } from 'vitest';
import { shapes } from './sharedApp.ts';

test('CSS can morph every shape into every other, because they have as many points', () => {
  const all = [shapes.circle, shapes.cookie, shapes.jagged, shapes.roundedRectangle(3, 1.6), shapes.shapeAt(4, 9, 1, 4)];
  for (const shape of all) {
    expect(shape).toMatch(/^polygon\((-?[\d.]+% -?[\d.]+%,?)+\)$/);
    expect(shape.split(',')).toHaveLength(180);
  }
});
