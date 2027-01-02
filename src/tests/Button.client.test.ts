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
  const mounted = mount(Button, {
    target,
    props: { ...props, children } as ButtonProps,
  });
  cleanup = () => unmount(mounted);
  return target;
};

const hoverClasses = (element: Element | null) =>
  [...(element?.classList ?? [])].filter((name) => name.includes('hover:'));

const classesOf = (target: HTMLElement) => [
  ...(target.querySelector('button')?.classList ?? []),
];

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
    ['카드 안 비활성', { disabled: true, surface: 'card' }],
    [
      '카드 안 아이콘 비활성',
      { disabled: true, variant: 'icon', surface: 'card' },
    ],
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

  it.each([
    [
      'page',
      ['bg-neutral-100', 'dark:bg-neutral-900', 'px-3', 'py-2'],
      ['hover:bg-neutral-200', 'dark:hover:bg-neutral-800'],
    ],
    [
      'raised',
      ['bg-neutral-100', 'dark:bg-neutral-800', 'px-4'],
      ['hover:bg-neutral-200', 'dark:hover:bg-neutral-700'],
    ],
    [
      'card',
      ['bg-neutral-200', 'dark:bg-neutral-800', 'px-4'],
      ['hover:bg-neutral-300', 'dark:hover:bg-neutral-700'],
    ],
  ] as const)(
    '2차 버튼은 %s 표면에 맞춘 채움과 올림을 쓴다',
    (surface, fill, raise) => {
      const classes = classesOf(render({ type: 'button', surface }));

      expect(classes).toEqual(expect.arrayContaining([...fill, ...raise]));
    },
  );

  it('카드 안 2차 버튼은 카드 바탕에 묻히는 neutral-100 을 쓰지 않는다', () => {
    const classes = classesOf(render({ type: 'button', surface: 'card' }));

    expect(classes).not.toContain('bg-neutral-100');
    expect(classes).not.toContain('hover:bg-neutral-200');
  });

  it.each([
    ['page', ['hover:bg-neutral-100', 'dark:hover:bg-neutral-900']],
    ['raised', ['hover:bg-neutral-100', 'dark:hover:bg-neutral-800']],
    ['card', ['hover:bg-neutral-200', 'dark:hover:bg-neutral-800']],
  ] as const)('아이콘 버튼은 %s 표면에 맞춘 올림을 쓴다', (surface, raise) => {
    const classes = classesOf(
      render({ type: 'button', variant: 'icon', surface, 'aria-label': 'x' }),
    );

    expect(classes).toEqual(expect.arrayContaining([...raise]));
    expect(classes).not.toContain('bg-neutral-100');
  });

  it('글자 링크는 바탕과 가로 여백 없이 줄 높이를 지키고 올리면 밑줄을 긋는다', () => {
    const target = render({ variant: 'link', href: '/products' });
    const classes = [...(target.querySelector('a')?.classList ?? [])];

    expect(classes).toEqual(
      expect.arrayContaining(['min-h-11', 'md:min-h-9', 'hover:underline']),
    );
    expect(
      classes.filter((name) => /(?:^|:)(?:bg|p|px|pl|pr|ps|pe)-/.test(name)),
    ).toEqual([]);
  });

  it('주소를 넘기면 링크로 그리고 잠그지 않는다', () => {
    const target = render({ variant: 'primary', href: '/products' });

    const link = target.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/products');
    expect(link?.textContent?.trim()).toBe('Save');
    expect(link?.hasAttribute('disabled')).toBe(false);
    expect(link?.hasAttribute('type')).toBe(false);
    expect(target.querySelector('button')).toBeNull();
  });

  it('type 을 생략하면 기본으로 button 이고 submit 을 넘기면 유지한다', () => {
    const defaultTarget = render({});
    expect(defaultTarget.querySelector('button')?.getAttribute('type')).toBe(
      'button',
    );
    cleanup?.();

    const submitTarget = render({ type: 'submit' });
    expect(submitTarget.querySelector('button')?.getAttribute('type')).toBe(
      'submit',
    );
  });

  it.each([
    'primary',
    'secondary',
    'outline',
    'text',
    'link',
    'danger',
    'danger-outline',
  ] as const)(
    '작은 크기는 %s 변형에서도 작은 버튼 여백과 높이를 쓴다',
    (variant) => {
      const classes = classesOf(
        render({ type: 'button', variant, size: 'small' }),
      );

      expect(classes).toEqual(
        expect.arrayContaining([
          'min-h-11',
          'px-3',
          'py-1.5',
          'text-xs',
          'md:min-h-8',
        ]),
      );
      expect(classes).not.toContain('md:min-h-9');
      expect(classes).not.toContain('text-sm');
      expect(classes).not.toContain('px-4');
    },
  );

  it('중립 바깥선의 기본 크기는 데스크톱 줄 높이를 지킨다', () => {
    const classes = classesOf(render({ type: 'button', variant: 'outline' }));

    expect(classes).toEqual(
      expect.arrayContaining(['min-h-11', 'md:min-h-9', 'px-4', 'text-sm']),
    );
  });
});
