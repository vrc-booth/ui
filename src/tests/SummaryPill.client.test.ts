import { createRawSnippet, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SummaryPill from '../lib/SummaryPill.svelte';
import type { SummaryPillProps } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const children = createRawSnippet(() => ({
  render: () => '<span>4.5 (12)</span>',
}));

const render = (props: Omit<SummaryPillProps, 'children'>) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(SummaryPill, {
    target,
    props: { ...props, children } as SummaryPillProps,
  });
  cleanup = () => unmount(mounted);
  return target.firstElementChild as HTMLElement;
};

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('SummaryPill', () => {
  it('바깥 알약 안에 행동과 닫기를 따로 두고 버튼을 겹치지 않는다', () => {
    const onclick = vi.fn();
    const ondismiss = vi.fn();
    const root = render({ onclick, ondismiss, dismissLabel: 'Hide' });

    expect(root.tagName).toBe('DIV');
    expect([...root.classList]).toEqual(
      expect.arrayContaining([
        'inline-flex',
        'rounded-full',
        'border',
        'border-neutral-200',
        'dark:border-neutral-700',
      ]),
    );
    const buttons = [...root.querySelectorAll('button')];
    expect(buttons).toHaveLength(2);
    expect(root.querySelector('button button')).toBeNull();

    buttons[0].click();
    expect(onclick).toHaveBeenCalledOnce();
    expect(ondismiss).not.toHaveBeenCalled();

    const dismiss = root.querySelector<HTMLButtonElement>(
      'button[aria-label="Hide"]',
    );
    dismiss?.click();
    expect(ondismiss).toHaveBeenCalledOnce();
    expect(onclick).toHaveBeenCalledOnce();
    expect(dismiss?.querySelector('svg')?.classList).toContain('size-3.5');
  });

  it('주소를 넘기면 행동을 링크로 그린다', () => {
    const root = render({
      href: 'https://example.test/product/1',
      target: '_blank',
      rel: 'noopener',
    });

    const link = root.querySelector('a');
    expect(link?.getAttribute('href')).toBe('https://example.test/product/1');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.textContent?.trim()).toBe('4.5 (12)');
    expect(root.querySelector('button')).toBeNull();
  });

  it('행동과 닫기는 키보드 포커스 윤곽선을 그린다', () => {
    const root = render({
      onclick: vi.fn(),
      ondismiss: vi.fn(),
      dismissLabel: 'Hide',
    });

    for (const button of root.querySelectorAll('button')) {
      expect(button.classList).toContain('focus-visible:outline-2');
    }
  });
});
