import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import SelectMenuHarness from './SelectMenuHarness.svelte';

let cleanup: (() => void) | undefined;

const render = (props: {
  value?: string;
  disabled?: boolean;
  placeholder?: string;
}) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(SelectMenuHarness, { target, props });
  cleanup = () => unmount(mounted);
  flushSync();
  return target;
};

const trigger = (target: HTMLElement) =>
  target.querySelector<HTMLButtonElement>('button[aria-label="정렬"]');

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('SelectMenu', () => {
  it('활성 상태에서 일치하는 값이 없으면 placeholder 를 보여준다', () => {
    const target = render({ value: '', placeholder: '선택하세요' });

    expect(trigger(target)?.textContent?.trim()).toBe('선택하세요');
  });

  it('비활성 상태에서는 placeholder 가 있으면 우선하고 없으면 현재 선택 라벨을 유지한다', () => {
    const withPlaceholder = render({
      value: 'new',
      disabled: true,
      placeholder: '고를 수 없음',
    });
    expect(trigger(withPlaceholder)?.textContent?.trim()).toBe('고를 수 없음');
    cleanup?.();

    const withoutPlaceholder = render({ value: 'new', disabled: true });
    expect(trigger(withoutPlaceholder)?.textContent?.trim()).toBe('최신순');
  });

  it('메뉴가 열린 상태에서 비활성화되면 메뉴를 닫는다', () => {
    const target = render({ value: 'new' });

    trigger(target)?.click();
    flushSync();
    expect(trigger(target)?.getAttribute('aria-expanded')).toBe('true');

    target.querySelector<HTMLButtonElement>('[data-toggle-disabled]')?.click();
    flushSync();
    expect(trigger(target)?.getAttribute('aria-expanded')).toBe('false');
  });
});
