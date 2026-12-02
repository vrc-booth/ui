import { mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import Input from '../lib/Input.svelte';
import SelectMenu from '../lib/SelectMenu.svelte';
import Textarea from '../lib/Textarea.svelte';
import type { ControlSurface } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const target = () => {
  const element = document.createElement('div');
  document.body.append(element);
  return element;
};

const renderInput = (surface: ControlSurface) => {
  const host = target();
  const mounted = mount(Input, {
    target: host,
    props: { variant: 'form', surface },
  });
  cleanup = () => unmount(mounted);
  return [...(host.querySelector('input')?.classList ?? [])];
};

const renderTextarea = (surface: ControlSurface) => {
  const host = target();
  const mounted = mount(Textarea, {
    target: host,
    props: { variant: 'form', surface },
  });
  cleanup = () => unmount(mounted);
  return [...(host.querySelector('textarea')?.classList ?? [])];
};

const brandFocus = [
  'focus:border-(--color-brand)',
  'focus:outline-2',
  'focus:-outline-offset-1',
  'focus:outline-(--color-brand)',
  'dark:focus:border-(--color-brand-light)',
  'dark:focus:outline-(--color-brand-light)',
];

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe.each([
  ['Input', renderInput],
  ['Textarea', renderTextarea],
] as const)('%s 폼 입력', (_, render) => {
  it.each([
    [
      'page',
      [
        'border',
        'border-neutral-200',
        'bg-white',
        'dark:border-neutral-700',
        'dark:bg-neutral-900',
      ],
    ],
    [
      'raised',
      [
        'border',
        'border-neutral-200',
        'bg-white',
        'dark:border-neutral-700',
        'dark:bg-neutral-950',
      ],
    ],
    [
      'card',
      [
        'border',
        'border-neutral-200',
        'bg-white',
        'dark:border-neutral-700',
        'dark:bg-neutral-900',
      ],
    ],
  ] as const)(
    '%s 표면 위에서 테두리와 브랜드 포커스 윤곽선을 갖는다',
    (surface, look) => {
      const classes = render(surface);

      expect(classes).toEqual(expect.arrayContaining([...look, ...brandFocus]));
    },
  );
});

describe('Input search / outline-small', () => {
  it.each(['search', 'outline-small'] as const)(
    '%s 변형도 테두리와 브랜드 포커스 윤곽선으로 통일한다',
    (variant) => {
      const host = target();
      const mounted = mount(Input, {
        target: host,
        props: { variant },
      });
      cleanup = () => unmount(mounted);
      const classes = [...(host.querySelector('input')?.classList ?? [])];

      expect(classes).toEqual(
        expect.arrayContaining([
          'border',
          'border-neutral-200',
          'bg-white',
          'dark:border-neutral-700',
          'dark:bg-neutral-900',
          ...brandFocus,
        ]),
      );
    },
  );
});

describe('SelectMenu 트리거', () => {
  it.each([
    ['page', 'dark:bg-neutral-900'],
    ['raised', 'dark:bg-neutral-950'],
    ['card', 'dark:bg-neutral-900'],
  ] as const)(
    '%s 표면 위에서 입력 컨트롤과 같은 테두리와 브랜드 포커스 윤곽선을 갖는다',
    (surface, darkBg) => {
      const host = target();
      const mounted = mount(SelectMenu, {
        target: host,
        props: {
          options: [{ value: 'a', label: 'A' }],
          value: 'a',
          onSelect: () => {},
          ariaLabel: '선택',
          surface,
        },
      });
      cleanup = () => unmount(mounted);
      const classes = [...(host.querySelector('button')?.classList ?? [])];

      expect(classes).toEqual(
        expect.arrayContaining([
          'border',
          'border-neutral-200',
          'bg-white',
          'dark:border-neutral-700',
          darkBg,
          'md:min-h-9',
          'md:py-1.5',
          'focus-visible:outline-(--color-brand)',
          'dark:focus-visible:outline-(--color-brand-light)',
        ]),
      );
    },
  );
});
