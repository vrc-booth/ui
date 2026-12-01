import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import Tabs from '../lib/Tabs.svelte';
import TabsHarness from './TabsHarness.svelte';

let cleanup: (() => void) | undefined;

const target = () => {
  const element = document.createElement('div');
  document.body.append(element);
  return element;
};

const currentLabels = (root: Element) =>
  [...root.querySelectorAll('[aria-current="page"]')].map((element) =>
    element.textContent?.trim(),
  );

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Tabs', () => {
  it('현재 탭 하나만 aria-current 이고 누른 탭으로 옮겨 간다', () => {
    const root = target();
    const mounted = mount(TabsHarness, { target: root });
    cleanup = () => unmount(mounted);
    expect(currentLabels(root)).toEqual(['Products']);

    const shops = [...root.querySelectorAll('button')].find(
      (element) => element.textContent?.trim() === 'Shops',
    );
    shops?.click();
    flushSync();
    expect(currentLabels(root)).toEqual(['Shops']);
  });

  it('주소가 있는 탭은 링크다', () => {
    const root = target();
    const mounted = mount(Tabs, {
      target: root,
      props: {
        current: 'all',
        items: [
          { key: 'all', label: 'All', href: '/reviews' },
          { key: 'mine', label: 'Mine', href: '/reviews/mine' },
        ],
      },
    });
    cleanup = () => unmount(mounted);

    expect(
      [...root.querySelectorAll('a')].map((a) => a.getAttribute('href')),
    ).toEqual(['/reviews', '/reviews/mine']);
    expect(currentLabels(root)).toEqual(['All']);
  });
});
