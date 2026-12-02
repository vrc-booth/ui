import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TooltipHarness from './TooltipHarness.svelte';

let cleanup: (() => void) | undefined;

const content = () => document.querySelector('[data-tooltip-content]');

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Tooltip', () => {
  it('트리거에 포커스가 오면 글자를 보이고 트리거가 그 글자를 가리킨다', async () => {
    const target = document.createElement('div');
    document.body.append(target);
    const mounted = mount(TooltipHarness, { target });
    cleanup = () => unmount(mounted);
    flushSync();
    const trigger = target.querySelector('button');
    expect(trigger?.getAttribute('aria-label')).toBe('Dark mode');
    expect(content()).toBeNull();

    trigger?.focus();
    flushSync();

    await vi.waitFor(() =>
      expect(content()?.textContent?.trim()).toBe('Dark mode'),
    );
    expect(trigger?.getAttribute('aria-describedby')).toBe(content()?.id);

    trigger?.blur();
    flushSync();
    await vi.waitFor(() => expect(content()).toBeNull());
  });
});
