import { createRawSnippet, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import Block from '../lib/Block.svelte';
import type { BlockProps } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const children = createRawSnippet(() => ({
  render: () => '<span>Body</span>',
}));

const render = (props: Omit<BlockProps, 'children'>) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(Block, { target, props: { ...props, children } });
  cleanup = () => unmount(mounted);
  return [...(target.firstElementChild?.classList ?? [])];
};

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Block tone', () => {
  it('기본 톤은 기존 카드 모양 그대로다', () => {
    expect(render({ variant: 'card' })).toEqual([
      'rounded-2xl',
      'bg-neutral-50',
      'dark:bg-neutral-900/60',
      'p-4',
    ]);
  });

  it('위험 톤의 테두리 상자는 중립 테두리를 위험 구역 테두리로 바꾼다', () => {
    const classes = render({
      variant: 'outline',
      tone: 'danger',
      padding: 'md',
    });

    expect(classes).toEqual(
      expect.arrayContaining([
        'rounded-xl',
        'border',
        'border-red-200',
        'dark:border-red-900/60',
        'p-4',
      ]),
    );
    expect(classes).not.toContain('border-neutral-200');
    expect(classes).not.toContain('dark:border-neutral-800');
  });

  it('위험 톤의 카드는 카드 바탕에 위험 구역 테두리를 더한다', () => {
    const classes = render({ variant: 'card', tone: 'danger' });

    expect(classes).toEqual(
      expect.arrayContaining([
        'bg-neutral-50',
        'border-red-200',
        'dark:border-red-900/60',
      ]),
    );
  });

  it('브랜드 톤은 중립 바탕 대신 얇은 브랜드 테두리와 옅은 틴트를 쓴다', () => {
    const classes = render({ variant: 'card', tone: 'brand' });

    expect(classes).toEqual(
      expect.arrayContaining([
        'rounded-2xl',
        'border',
        'border-(--color-brand)/40',
        'bg-(--color-brand)/5',
        'dark:border-(--color-brand-light)/40',
        'dark:bg-(--color-brand-light)/10',
        'p-4',
      ]),
    );
    expect(classes).not.toContain('bg-neutral-50');
    expect(classes.some((name) => name.startsWith('hover:'))).toBe(false);
  });

  it('누르는 브랜드 블록은 브랜드 틴트로 올린다', () => {
    const classes = render({ variant: 'card', tone: 'brand', pressable: true });

    expect(classes).toEqual(
      expect.arrayContaining([
        'transition-colors',
        'hover:bg-(--color-brand)/10',
        'dark:hover:bg-(--color-brand-light)/15',
      ]),
    );
    expect(classes).not.toContain('hover:bg-neutral-200');
  });
});
