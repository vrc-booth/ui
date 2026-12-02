import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DisclosureHarness from './DisclosureHarness.svelte';

let cleanup: (() => void) | undefined;

const render = (props: {
  disabled?: boolean;
  onOpenChange?: (open: boolean) => void;
}) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(DisclosureHarness, { target, props });
  cleanup = () => unmount(mounted);
  flushSync();
  const trigger = target.querySelector('button');
  if (!trigger) throw new Error('트리거가 없다');
  const body = () => target.querySelector('p')?.closest('[hidden]') === null;
  return { trigger, body };
};

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Disclosure', () => {
  it('트리거를 누르면 열리고 다시 누르면 닫힌다', async () => {
    const onOpenChange = vi.fn();
    const { trigger, body } = render({ onOpenChange });
    expect(trigger.getAttribute('aria-label')).toBe('Filters');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.textContent?.trim()).toBe('Show');
    expect(body()).toBe(false);

    trigger.click();
    flushSync();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(trigger.textContent?.trim()).toBe('Hide');
    expect(body()).toBe(true);

    trigger.click();
    flushSync();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    await vi.waitFor(() => expect(body()).toBe(false));
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it('비활성이면 눌러도 열리지 않는다', () => {
    const { trigger, body } = render({ disabled: true });

    trigger.click();
    flushSync();

    expect(trigger.disabled).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(body()).toBe(false);
  });

  it('트리거는 누름 최소 44px 의 아이콘 버튼이다', () => {
    const { trigger } = render({});

    expect(trigger.classList).toContain('min-h-11');
    expect(trigger.classList).toContain('min-w-11');
    expect(trigger.classList).toContain('rounded-lg');
  });
});
