import { flushSync, mount, unmount } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DialogFocusHarness from './DialogFocusHarness.svelte';

let target: HTMLDivElement;
let cleanup: (() => void) | undefined;

const button = (name: string) =>
  [...document.querySelectorAll<HTMLButtonElement>('button')].find(
    (element) => element.textContent?.trim() === name,
  );

const openAndConfirm = async (moveFocus: boolean) => {
  const mounted = mount(DialogFocusHarness, { target, props: { moveFocus } });
  cleanup = () => unmount(mounted);
  flushSync();
  button('Open')?.focus();
  button('Open')?.click();
  await vi.waitFor(() => expect(button('Confirm')).toBeDefined());
  button('Confirm')?.click();
  await vi.waitFor(() => expect(button('Confirm')).toBeUndefined());
};

beforeEach(() => {
  target = document.createElement('div');
  document.body.append(target);
});

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  target.remove();
});

describe('dialog focus after closing', () => {
  it('returns focus to the opener when no element is given', async () => {
    await openAndConfirm(false);

    await vi.waitFor(() => expect(document.activeElement).toBe(button('Open')));
  });

  it('moves focus to the given element', async () => {
    await openAndConfirm(true);

    await vi.waitFor(() =>
      expect(document.activeElement).toBe(button('Next item')),
    );
  });
});
