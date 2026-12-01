import { createRawSnippet, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Button from '../lib/Button.svelte';
import type { ButtonProps } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const children = createRawSnippet(() => ({
  render: () => '<span>Save</span>',
}));

const render = (props: Omit<ButtonProps, 'children'>) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(Button, { target, props: { ...props, children } });
  cleanup = () => unmount(mounted);
  return target;
};

const hoverClasses = (element: Element | null) =>
  [...(element?.classList ?? [])].filter((name) => name.includes('hover:'));

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Button', () => {
  it('진행 중에는 다시 누를 수 없고 바쁨을 알린다', () => {
    const onclick = vi.fn();
    const target = render({ type: 'button', pending: true, onclick });

    const button = target.querySelector('button');
    expect(button?.disabled).toBe(true);
    expect(button?.getAttribute('aria-busy')).toBe('true');
    expect(target.querySelector('svg.animate-spin')).not.toBeNull();
    button?.click();
    expect(onclick).not.toHaveBeenCalled();
  });

  it('쉬는 버튼은 켜져 있고 진행 표시가 없다', () => {
    const target = render({ type: 'button' });

    const button = target.querySelector('button');
    expect(button?.disabled).toBe(false);
    expect(button?.getAttribute('aria-busy')).toBe('false');
    expect(target.querySelector('svg.animate-spin')).toBeNull();
    expect(hoverClasses(button).length).toBeGreaterThan(0);
  });

  it.each([
    ['비활성', { disabled: true }],
    ['진행 중', { pending: true }],
    ['aria-disabled', { 'aria-disabled': true }],
    ['선택한 채로 비활성', { disabled: true, 'aria-pressed': true }],
  ] as const)('%s 버튼은 포인터를 올려도 모양이 바뀌지 않는다', (_, state) => {
    const target = render({ type: 'button', ...state });

    expect(hoverClasses(target.querySelector('button'))).toEqual([]);
  });

  it('비활성은 흐리게, 진행 중은 기다림 포인터로 보인다', () => {
    const disabled = render({ type: 'button', disabled: true });
    expect(disabled.querySelector('button')?.classList).toContain('opacity-50');
    cleanup?.();

    const pending = render({ type: 'button', pending: true });
    const classes = pending.querySelector('button')?.classList;
    expect(classes).toContain('cursor-wait');
    expect(classes).not.toContain('opacity-50');
  });

  it('주소를 넘기면 링크로 그리고 잠그지 않는다', () => {
    const target = render({ variant: 'primary', href: '/products' });

    const link = target.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/products');
    expect(link?.hasAttribute('disabled')).toBe(false);
    expect(target.querySelector('button')).toBeNull();
  });
});
