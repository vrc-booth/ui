import { createRawSnippet, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Alert from '../lib/Alert.svelte';
import type { AlertProps } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const children = createRawSnippet(() => ({
  render: () => '<span>Body text</span>',
}));

const action = createRawSnippet(() => ({
  render: () => '<a href="/next">Open</a>',
}));

const render = (props: Omit<AlertProps, 'children'>) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(Alert, {
    target,
    props: { ...props, children } as AlertProps,
  });
  cleanup = () => unmount(mounted);
  const root = target.firstElementChild as HTMLElement;
  return { target, root };
};

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Alert', () => {
  it.each([
    [
      'inline',
      'neutral',
      ['rounded-lg', 'px-3', 'py-2', 'bg-neutral-100', 'text-xs'],
    ],
    [
      'inline',
      'warning',
      ['bg-amber-50', 'text-amber-800', 'dark:text-amber-300', 'text-sm'],
    ],
    [
      'inline',
      'success',
      ['bg-green-50', 'text-green-800', 'dark:text-green-300'],
    ],
    [
      'inline',
      'error',
      ['border-red-200', 'dark:border-red-900/60', 'text-neutral-700'],
    ],
    [
      'box',
      'warning',
      [
        'rounded-xl',
        'p-4',
        'border-amber-300',
        'bg-amber-50',
        'dark:border-amber-700/60',
        'dark:text-amber-200',
      ],
    ],
    [
      'box',
      'neutral',
      ['border-neutral-200', 'dark:border-neutral-800', 'text-neutral-700'],
    ],
  ] as const)('%s %s 는 UI 규칙의 상태색을 쓴다', (variant, tone, classes) => {
    const { root } = render({ variant, tone });

    expect([...root.classList]).toEqual(expect.arrayContaining([...classes]));
  });

  it('오류 글자는 중립색이고 red 는 아이콘에만 쓴다', () => {
    const { root } = render({ tone: 'error' });

    expect(
      [...root.classList].filter((name) => name.startsWith('text-red')),
    ).toEqual([]);
    expect(root.querySelector('svg')?.classList).toContain('text-red-500');
  });

  it('줄 안 안내와 경고에는 아이콘이 없다', () => {
    expect(render({ tone: 'neutral' }).root.querySelector('svg')).toBeNull();
    cleanup?.();
    expect(render({ tone: 'warning' }).root.querySelector('svg')).toBeNull();
  });

  it('role 은 넘길 때만 단다', () => {
    expect(render({}).root.hasAttribute('role')).toBe(false);
    cleanup?.();
    expect(render({ role: 'status' }).root.getAttribute('role')).toBe('status');
  });

  it('제목을 넘기면 제목 줄 아래에 본문을 둔다', () => {
    const { root } = render({ variant: 'box', title: 'Copy it now' });

    const title = root.querySelector('p');
    expect(title?.textContent).toBe('Copy it now');
    expect(title?.classList).toContain('font-medium');
    expect(root.textContent).toContain('Body text');
  });

  it('닫기 처리기를 넘기면 이름 있는 닫기 버튼이 그것을 부른다', () => {
    const ondismiss = vi.fn();
    const { root } = render({
      tone: 'warning',
      variant: 'box',
      ondismiss,
      dismissLabel: 'Close',
    });

    const button = root.querySelector<HTMLButtonElement>(
      'button[aria-label="Close"]',
    );
    expect([...(button?.classList ?? [])]).toEqual(
      expect.arrayContaining(['size-11', 'md:size-8', 'text-amber-700']),
    );
    button?.click();
    expect(ondismiss).toHaveBeenCalledOnce();
  });

  it('닫기 처리기가 없으면 버튼을 그리지 않는다', () => {
    expect(render({}).root.querySelector('button')).toBeNull();
  });

  it('행동 스니펫을 그린다', () => {
    const { root } = render({ tone: 'success', action });

    expect(root.querySelector('a')?.getAttribute('href')).toBe('/next');
  });
});
