import { createRawSnippet, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import Chip from '../lib/Chip.svelte';
import type { ChipProps } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const children = createRawSnippet(() => ({
  render: () => '<span>Shop</span>',
}));

const render = (props: Omit<ChipProps, 'children'>) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(Chip, {
    target,
    props: { ...props, children } as ChipProps,
  });
  cleanup = () => unmount(mounted);
  return target.querySelector('a, button');
};

const classesOf = (chip: Element | null) => [...(chip?.classList ?? [])];

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Chip', () => {
  it('대상 칩은 기본으로 채운 중립 바탕이다', () => {
    const classes = classesOf(render({ variant: 'subject', href: '/shop/1' }));

    expect(classes).toContain('bg-neutral-100');
    expect(classes).toContain('dark:bg-neutral-800');
  });

  it('채운 타일 위 대상 칩은 흰 바탕으로 타일과 나뉜다', () => {
    const chip = render({ variant: 'subject', surface: 'tile', href: '/1' });

    const classes = classesOf(chip);
    expect(classes).toContain('bg-white');
    expect(classes).toContain('dark:bg-neutral-800');
    expect(classes).not.toContain('bg-neutral-100');
    expect(chip?.tagName).toBe('A');
    expect(chip?.hasAttribute('surface')).toBe(false);
  });
});
