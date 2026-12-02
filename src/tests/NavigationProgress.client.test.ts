import { flushSync, mount, unmount } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import NavigationProgressHarness from './NavigationProgressHarness.svelte';

let cleanup: (() => void) | undefined;
let target: HTMLDivElement;

const toggle = () => {
  target.querySelector('button')?.click();
  flushSync();
};

const bar = () => target.querySelector('[role="progressbar"]');

beforeEach(() => {
  vi.useFakeTimers();
  target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(NavigationProgressHarness, { target });
  cleanup = () => unmount(mounted);
  flushSync();
});

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  vi.useRealTimers();
  document.body.replaceChildren();
});

describe('NavigationProgress', () => {
  it('이동이 150ms 를 넘겨야 막대를 보인다', () => {
    toggle();
    vi.advanceTimersByTime(149);
    flushSync();
    expect(bar()).toBeNull();

    vi.advanceTimersByTime(1);
    flushSync();
    expect(bar()?.getAttribute('aria-busy')).toBe('true');
    expect(bar()?.getAttribute('aria-label')).toBe('Loading');
    expect(bar()?.getAttribute('aria-valuetext')).toBe('Loading');
    expect(bar()?.textContent?.trim()).toBe('Loading');
  });

  it('150ms 안에 끝난 이동은 막대를 그리지 않는다', () => {
    toggle();
    vi.advanceTimersByTime(100);
    toggle();
    vi.advanceTimersByTime(200);
    flushSync();

    expect(bar()).toBeNull();
  });

  it('이동이 끝나면 막대를 지우고 다음 이동은 다시 150ms 를 기다린다', () => {
    toggle();
    vi.advanceTimersByTime(150);
    flushSync();
    expect(bar()).not.toBeNull();

    toggle();
    expect(bar()).toBeNull();

    toggle();
    vi.advanceTimersByTime(149);
    flushSync();
    expect(bar()).toBeNull();
  });
});
