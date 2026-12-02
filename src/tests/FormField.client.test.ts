import { createRawSnippet, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import FormField from '../lib/FormField.svelte';
import type { FormFieldProps } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const children = createRawSnippet(() => ({
  render: () => '<input id="review-body" />',
}));

const render = (props: Omit<FormFieldProps, 'children'>) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(FormField, { target, props: { ...props, children } });
  cleanup = () => unmount(mounted);
  return target.firstElementChild as HTMLElement;
};

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('FormField', () => {
  it('라벨을 컨트롤 id 에 잇고 UI 규칙의 칸 묶음을 쓴다', () => {
    const root = render({ label: 'Review', forId: 'review-body' });

    expect([...root.classList]).toEqual(
      expect.arrayContaining(['flex', 'flex-col', 'gap-1', 'text-sm']),
    );
    expect(root.querySelector('label')?.getAttribute('for')).toBe(
      'review-body',
    );
    expect(root.querySelector('input')).not.toBeNull();
  });

  it('id 가 없으면 라벨 요소 대신 글자 칸을 그린다', () => {
    const root = render({ label: 'Visibility' });

    expect(root.querySelector('label')).toBeNull();
    expect(root.textContent).toContain('Visibility');
  });

  it('도움말과 오류는 넘긴 id 로 컨트롤 줄 아래에 둔다', () => {
    const root = render({
      label: 'Review',
      forId: 'review-body',
      help: 'Up to 500 characters',
      helpId: 'review-help',
      error: 'Too long',
      errorId: 'review-error',
    });

    const help = root.querySelector('#review-help');
    const error = root.querySelector('#review-error');
    expect(help?.textContent?.trim()).toBe('Up to 500 characters');
    expect([...(help?.classList ?? [])]).toEqual(
      expect.arrayContaining(['text-neutral-500', 'dark:text-neutral-400']),
    );
    expect(error?.textContent?.trim()).toBe('Too long');
    expect(error?.querySelector('svg')?.classList).toContain('text-red-500');
    expect(
      [...(error?.classList ?? [])].some((name) => name.startsWith('text-red')),
    ).toBe(false);
    const input = root.querySelector('input');
    if (!input || !help) throw new Error('field parts missing');
    expect(
      input.compareDocumentPosition(help) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('글자 수는 고정폭 숫자이고 한도를 넘으면 붉어진다', () => {
    const within = render({
      label: 'Review',
      counter: { current: 120, max: 500, label: 'Characters', id: 'count' },
    });
    const count = within.querySelector('#count');
    expect(count?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Characters 120 / 500',
    );
    expect(count?.classList).toContain('tabular-nums');
    expect(count?.classList).toContain('text-neutral-500');
    cleanup?.();

    const over = render({
      label: 'Review',
      counter: { current: 501, max: 500, id: 'count' },
    });
    expect([...(over.querySelector('#count')?.classList ?? [])]).toEqual(
      expect.arrayContaining(['text-red-600', 'dark:text-red-400']),
    );
  });

  it('필수 표시는 낭독하지 않는다', () => {
    const root = render({ label: 'Name', forId: 'name', required: true });

    const mark = root.querySelector('label [aria-hidden="true"]');
    expect(mark?.textContent).toBe('*');
  });

  it('도움말, 오류, 글자 수가 없으면 아래 줄을 그리지 않는다', () => {
    const root = render({ label: 'Name', forId: 'name' });

    expect(root.children).toHaveLength(2);
  });
});
