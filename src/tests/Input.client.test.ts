import { mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import Input from '../lib/Input.svelte';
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
    ['page', ['bg-neutral-100', 'dark:bg-neutral-900']],
    ['raised', ['bg-neutral-100', 'dark:bg-neutral-800']],
  ] as const)('%s 표면 위는 테두리 없이 채운다', (surface, look) => {
    const classes = render(surface);

    expect(classes).toEqual(expect.arrayContaining([...look]));
    expect(classes).not.toContain('border');
  });

  it('카드 안은 흰 바탕과 테두리로 카드와 나뉘고 다크에서는 채운다', () => {
    const classes = render('card');

    expect(classes).toEqual(
      expect.arrayContaining([
        'border',
        'border-neutral-200',
        'bg-white',
        'dark:border-transparent',
        'dark:bg-neutral-800',
      ]),
    );
    expect(classes).not.toContain('bg-neutral-100');
  });
});
