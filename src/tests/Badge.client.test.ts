import { createRawSnippet, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import Badge from '../lib/Badge.svelte';
import type { BadgeProps } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const children = createRawSnippet(() => ({
  render: () => '<span>Adult</span>',
}));

const render = (props: BadgeProps) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(Badge, { target, props });
  cleanup = () => unmount(mounted);
  return target.querySelector('span');
};

const classesOf = (badge: Element | null) => [...(badge?.classList ?? [])];

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Badge', () => {
  it.each([
    ['red', ['bg-red-100', 'text-red-700']],
    ['amber', ['bg-amber-100', 'text-amber-800']],
  ] as const)(
    '사진 위 %s 상태 배지는 두 모드에 같은 불투명 바탕을 쓴다',
    (tone, look) => {
      const badge = render({
        variant: 'status',
        tone,
        surface: 'image',
        children,
      });

      const classes = classesOf(badge);
      expect(classes).toEqual(expect.arrayContaining([...look]));
      expect(classes.filter((name) => name.startsWith('dark:'))).toEqual([]);
      expect(badge?.hasAttribute('surface')).toBe(false);
    },
  );

  it('기본 상태 배지는 다크 모드에서 옅은 바탕으로 바꾼다', () => {
    const classes = classesOf(
      render({ variant: 'status', tone: 'amber', children }),
    );

    expect(classes).toEqual(
      expect.arrayContaining(['bg-amber-100', 'dark:bg-amber-500/15']),
    );
  });

  it('브랜드 배지는 옅은 브랜드 바탕과 브랜드 글자를 짝으로 쓴다', () => {
    const classes = classesOf(
      render({ variant: 'brand', title: 'Verified', children }),
    );

    expect(classes).toEqual(
      expect.arrayContaining([
        'bg-(--color-brand)/10',
        'text-(--color-brand-deep)',
        'text-xs',
        'dark:bg-(--color-brand-light)/15',
        'dark:text-(--color-brand-light)',
      ]),
    );
  });
});
