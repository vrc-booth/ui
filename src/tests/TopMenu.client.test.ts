import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TopMenuHarness from './TopMenuHarness.svelte';

let cleanup: (() => void) | undefined;

const render = () => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(TopMenuHarness, { target });
  cleanup = () => unmount(mounted);
  flushSync();
  return target;
};

const button = (root: Element, name: string) =>
  [...root.querySelectorAll<HTMLButtonElement>('button')].find(
    (element) =>
      element.getAttribute('aria-label') === name ||
      element.textContent?.trim() === name,
  );

const navs = (root: Element) => [
  ...root.querySelectorAll('header nav[aria-label="Menu"]'),
];

const panelHidden = (root: Element) =>
  navs(root)[1]?.closest('[hidden]') !== null;

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('TopMenu', () => {
  it('데스크톱 탐색 묶음과 모바일 세로 링크가 같은 현재 항목 하나를 표시한다', () => {
    const root = render();

    expect(
      navs(root).map((nav) =>
        [...nav.querySelectorAll('a[aria-current="page"]')].map((link) =>
          link.textContent?.trim(),
        ),
      ),
    ).toEqual([['Products'], ['Products']]);
    expect(root.querySelector('header a[href="/"]')?.textContent?.trim()).toBe(
      'VRC-BOOTH',
    );
    expect(button(root, 'Tools')).toBeDefined();
  });

  it('모바일 메뉴 트리거가 패널을 열고 닫는다', async () => {
    const root = render();
    const trigger = button(root, 'Menu');
    expect(trigger?.getAttribute('aria-expanded')).toBe('false');
    expect(panelHidden(root)).toBe(true);

    trigger?.click();
    flushSync();
    expect(trigger?.getAttribute('aria-expanded')).toBe('true');
    expect(panelHidden(root)).toBe(false);
    expect(root.textContent).toContain('User row');
    expect(root.textContent).toContain('Footer row');

    trigger?.click();
    flushSync();
    expect(trigger?.getAttribute('aria-expanded')).toBe('false');
    await vi.waitFor(() => expect(panelHidden(root)).toBe(true));
  });

  it('바깥에서 open 을 끄면 모바일 메뉴가 닫힌다', async () => {
    const root = render();
    button(root, 'Menu')?.click();
    flushSync();
    expect(panelHidden(root)).toBe(false);

    button(root, 'Navigate')?.click();
    flushSync();

    expect(button(root, 'Menu')?.getAttribute('aria-expanded')).toBe('false');
    await vi.waitFor(() => expect(panelHidden(root)).toBe(true));
  });
});
