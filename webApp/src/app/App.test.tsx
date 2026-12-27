import { act, fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { device } from '../test/setup.ts';
import { App } from './App.tsx';
import { portfolio, shapes } from './sharedApp.ts';

const pass = (millis: number) => act(() => vi.advanceTimersByTime(millis));
const outlines = () => [...document.querySelectorAll<HTMLElement>('.shape')].map((it) => it.style.clipPath);
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
const visible = () => [...document.querySelectorAll('.screen:not(.is-hidden)')].map((it) => it.getAttribute('alt'));

test('shows every project and every job', () => {
  render(<App />);

  for (const name of [portfolio.mainProject.name, ...portfolio.projects.map((it) => it.name)]) {
    expect(screen.getByRole('heading', { name })).toBeTruthy();
  }
  for (const job of portfolio.journey) expect(screen.getByText(job.place)).toBeTruthy();
});

test('the shapes move until someone pauses them', () => {
  render(<App />);
  const first = outlines();
  pass(shapes.beatMillis * 2);
  const later = outlines();
  expect(later).not.toEqual(first);

  click('Pause motion');
  pass(shapes.beatMillis * 5);
  expect(outlines()).toEqual(later);

  click('Play motion');
  pass(shapes.beatMillis * 2);
  expect(outlines()).not.toEqual(later);
});

test('nothing moves for someone who asked their device for less motion', () => {
  device({ isStill: true });
  render(<App />);
  const first = outlines();
  pass(shapes.beatMillis * 5);
  expect(outlines()).toEqual(first);
  expect(screen.getByRole('button', { name: 'Play motion' })).toBeTruthy();
});

test('a screen changes once its shape is folded', () => {
  render(<App />);
  const [report, chats] = portfolio.mainProject.screens;
  expect(visible()).toContain(report.desktop.description);

  click(chats.label);
  expect(screen.getByRole('button', { name: chats.label }).getAttribute('aria-pressed')).toBe('true');
  expect(visible()).toContain(report.desktop.description);

  pass(500);
  expect(visible()).toContain(chats.desktop.description);
  expect(visible()).toContain(chats.phone.description);
  expect(visible()).not.toContain(report.desktop.description);
});

test('the dark theme also shows the app in dark, and the choice is kept', () => {
  render(<App />);
  const [report] = portfolio.mainProject.screens;
  const source = () => screen.getByAltText(report.phone.description).getAttribute('src');
  const theme = () => document.documentElement.dataset.theme;
  expect(source()).not.toContain('-dark');

  click('Dark mode');
  expect(theme()).toBe('dark');
  expect(localStorage.getItem('theme')).toBe('dark');
  for (const { desktop, phone } of portfolio.mainProject.screens) {
    for (const image of [desktop, phone]) {
      expect(screen.getByAltText(image.description).getAttribute('src')).toContain(`${image.name}-dark`);
    }
  }

  // Back at the theme of the device, there is no choice left to keep.
  click('Light mode');
  expect(theme()).toBe('light');
  expect(localStorage.getItem('theme')).toBeNull();
  expect(source()).not.toContain('-dark');
});

test('before and after stay as chosen', () => {
  render(<App />);
  expect(screen.getByText(portfolio.rescue.after.value)).toBeTruthy();
  click('Show before');
  pass(shapes.beatMillis * 12);
  expect(screen.getByText(portfolio.rescue.before.value)).toBeTruthy();
});

test('a link to a section opens the page there', () => {
  const opened: string[] = [];
  Element.prototype.scrollIntoView = function () { opened.push(this.id); };
  vi.spyOn(performance, 'getEntriesByType').mockReturnValue([]);

  location.hash = '#contact';
  render(<App />);
  expect(opened).toEqual(['contact']);

  location.hash = '#nothing-here';
  render(<App />);
  expect(opened).toEqual(['contact']);
  location.hash = '';
});
