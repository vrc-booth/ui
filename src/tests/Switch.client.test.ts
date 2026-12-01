import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import SwitchHarness from './SwitchHarness.svelte';

let cleanup: (() => void) | undefined;

const render = (disabled: boolean) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(SwitchHarness, { target, props: { disabled } });
  cleanup = () => unmount(mounted);
  return target.querySelector<HTMLButtonElement>('[role="switch"]');
};

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Switch', () => {
  it('누르면 꺼짐과 켜짐이 번갈아 바뀐다', () => {
    const toggle = render(false);
    expect(toggle?.getAttribute('aria-checked')).toBe('false');

    toggle?.click();
    flushSync();
    expect(toggle?.getAttribute('aria-checked')).toBe('true');

    toggle?.click();
    flushSync();
    expect(toggle?.getAttribute('aria-checked')).toBe('false');
  });

  it('비활성이면 눌러도 그대로다', () => {
    const toggle = render(true);

    toggle?.click();
    flushSync();
    expect(toggle?.disabled).toBe(true);
    expect(toggle?.getAttribute('aria-checked')).toBe('false');
  });
});
