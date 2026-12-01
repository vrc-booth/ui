import { flushSync, mount, unmount, type Component } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ListSkeleton from '../lib/skeleton/ListSkeleton.svelte';
import ProductGridSkeleton from '../lib/skeleton/ProductGridSkeleton.svelte';
import TextSkeleton from '../lib/skeleton/TextSkeleton.svelte';

const labels = { loading: 'Loading', slow: 'Taking a while' };
let cleanup: (() => void) | undefined;

const show = <Props extends Record<string, unknown>>(
  component: Component<Props>,
  props: Props,
) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(component, { target, props });
  cleanup = () => unmount(mounted);
  flushSync();
  return target;
};

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  vi.useRealTimers();
  document.body.replaceChildren();
});

describe('스켈레톤', () => {
  it('카드 격자는 요청한 개수만큼 칸을 넘긴 격자 클래스 안에 만든다', () => {
    const root = show(ProductGridSkeleton, {
      labels,
      count: 8,
      gridClass: 'product-grid',
    });

    expect(
      root.querySelectorAll('.product-grid > .animate-pulse'),
    ).toHaveLength(8);
  });

  it('목록은 요청한 개수만큼 줄을 만들고 작성자가 있을 때만 아바타 자리를 둔다', () => {
    const withAvatar = show(ListSkeleton, { labels, count: 5, avatar: true });
    expect(withAvatar.querySelectorAll('.animate-pulse')).toHaveLength(5);
    expect(withAvatar.querySelectorAll('.rounded-full')).toHaveLength(5);
    cleanup?.();

    const withoutAvatar = show(ListSkeleton, { labels, count: 1 });
    expect(withoutAvatar.querySelectorAll('.rounded-full')).toHaveLength(0);
  });

  it.each([
    [
      '카드 격자',
      () => show(ProductGridSkeleton, { labels, count: 2, gridClass: 'grid' }),
    ],
    ['목록', () => show(ListSkeleton, { labels, count: 2 })],
    ['한 줄', () => show(TextSkeleton, { labels })],
  ] as const)(
    '%s 골격은 불러오는 중을 알리고 5초 전에는 느린 응답 문구가 없다',
    (_, render) => {
      const root = render();

      const status = root.querySelector('[role="status"]');
      expect(status?.getAttribute('aria-busy')).toBe('true');
      expect(status?.textContent).toContain('Loading');
      vi.advanceTimersByTime(4999);
      flushSync();
      expect(root.textContent).not.toContain('Taking a while');
    },
  );

  it.each([
    ['목록', () => show(ListSkeleton, { labels, count: 2, lines: 3 })],
    ['한 줄', () => show(TextSkeleton, { labels })],
  ] as const)('%s 골격은 5초부터 느린 응답 문구를 보인다', (_, render) => {
    const root = render();

    vi.advanceTimersByTime(5000);
    flushSync();
    expect(root.textContent).toContain('Taking a while');
  });
});
