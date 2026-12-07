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

  it('비활성 필터 칩은 누름을 막고 흐리게 그리며 올림을 뺀다', () => {
    const chip = render({
      variant: 'filter',
      type: 'button',
      disabled: true,
      'aria-pressed': true,
    });

    const classes = classesOf(chip);
    expect((chip as HTMLButtonElement).disabled).toBe(true);
    expect(classes).toContain('opacity-50');
    expect(classes.filter((token) => token.includes('hover:'))).toEqual([]);
    expect(chip?.getAttribute('aria-pressed')).toBe('true');
  });

  it('버튼 칩은 type 을 생략하면 button 이고 링크 칩에는 type 이 붙지 않는다', () => {
    const buttonChip = render({ variant: 'filter' });
    expect(buttonChip?.getAttribute('type')).toBe('button');
    cleanup?.();

    const linkChip = render({ variant: 'tag', href: '/tag/1' });
    expect(linkChip?.tagName).toBe('A');
    expect(linkChip?.hasAttribute('type')).toBe(false);
  });
});
