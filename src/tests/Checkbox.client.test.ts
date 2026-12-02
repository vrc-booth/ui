import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import CheckboxHarness from './CheckboxHarness.svelte';

let cleanup: (() => void) | undefined;

const render = (props: {
  disabled?: boolean;
  description?: string;
  placement?: 'start' | 'end';
  onchange?: (checked: boolean) => void;
  ariaLabel?: string;
  ariaDescribedby?: string;
}) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(CheckboxHarness, { target, props });
  cleanup = () => unmount(mounted);
  const label = target.querySelector('label');
  const input = target.querySelector<HTMLInputElement>(
    'input[type="checkbox"]',
  );
  if (!label || !input) throw new Error('checkbox missing');
  return { target, label, input };
};

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Checkbox', () => {
  it('네이티브 체크박스를 UI 규칙 모양으로 그리고 이름과 값을 넘긴다', () => {
    const { label, input } = render({});

    expect([...input.classList]).toEqual(
      expect.arrayContaining(['size-4', 'shrink-0', 'accent-(--color-brand)']),
    );
    expect(label.classList).toContain('min-h-11');
    expect(input.name).toBe('anonymous');
    expect(input.value).toBe('yes');
  });

  it('누르면 바인딩한 값이 바뀌고 처리기에 새 값을 넘긴다', () => {
    const onchange = vi.fn();
    const { target, input } = render({ onchange });

    input.click();
    flushSync();

    expect(target.querySelector('output')?.textContent).toBe('true');
    expect(onchange).toHaveBeenCalledWith(true);
  });

  it('비활성이면 흐리고 눌러도 그대로다', () => {
    const onchange = vi.fn();
    const { target, label, input } = render({ disabled: true, onchange });

    input.click();
    flushSync();

    expect(input.disabled).toBe(true);
    expect(label.classList).toContain('opacity-50');
    expect(label.classList).not.toContain('cursor-pointer');
    expect(target.querySelector('output')?.textContent).toBe('false');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('설명은 aria-describedby 로 잇고 이름에서는 뺀다', () => {
    const { target, input } = render({ description: 'Hides your name' });
    const textOf = (attribute: string) =>
      target
        .querySelector(`[id="${input.getAttribute(attribute)}"]`)
        ?.textContent?.trim();

    expect(textOf('aria-describedby')).toBe('Hides your name');
    expect(textOf('aria-labelledby')).toBe('Write anonymously');
  });

  it('설명이 없으면 이름은 label 이 준다', () => {
    const { input } = render({});

    expect(input.hasAttribute('aria-labelledby')).toBe(false);
    expect(input.hasAttribute('aria-describedby')).toBe(false);
  });

  it('호출부의 aria-describedby 와 aria-label 을 덮어쓰지 않는다', () => {
    const { input } = render({
      description: 'Hides your name',
      ariaLabel: 'Custom checkbox',
      ariaDescribedby: 'external-error',
    });

    expect(input.getAttribute('aria-label')).toBe('Custom checkbox');
    expect(input.hasAttribute('aria-labelledby')).toBe(false);
    const ids = (input.getAttribute('aria-describedby') ?? '').split(' ');
    expect(ids[0]).toBe('external-error');
    expect(ids).toHaveLength(2);
  });

  it.each([
    ['start', 0, ['gap-2']],
    ['end', 1, ['justify-between', 'gap-3']],
  ] as const)(
    '%s 배치는 체크박스를 글자 %s 번째에 둔다',
    (placement, index, classes) => {
      const { label } = render({ placement });

      expect(label.children[index]?.tagName).toBe('INPUT');
      expect([...label.classList]).toEqual(
        expect.arrayContaining([...classes]),
      );
    },
  );
});
