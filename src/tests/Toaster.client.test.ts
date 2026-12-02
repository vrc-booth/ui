import { flushSync, mount, unmount } from 'svelte';
import { toast } from 'svelte-sonner';
import { afterEach, describe, expect, it } from 'vitest';
import Toaster from '../lib/Toaster.svelte';
import type { ToasterProps } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const render = async (props: ToasterProps) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(Toaster, { target, props });
  cleanup = () => {
    toast.dismiss();
    unmount(mounted);
  };
  toast('Saved');
  flushSync();
  await new Promise((resolve) => setTimeout(resolve, 0));
  flushSync();
  const list = target.querySelector<HTMLElement>('[data-sonner-toaster]');
  if (!list) throw new Error('toaster list missing');
  return list;
};

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Toaster', () => {
  it('자리를 넘기지 않으면 svelte-sonner 기본값처럼 오른쪽 아래다', async () => {
    const list = await render({ dark: false });

    expect(list.dataset.yPosition).toBe('bottom');
    expect(list.dataset.xPosition).toBe('right');
    expect(list.dataset.sonnerTheme).toBe('light');
  });

  it('넘긴 자리와 여백으로 그린다', async () => {
    const list = await render({
      dark: true,
      position: 'top-center',
      offset: 12,
    });

    expect(list.dataset.yPosition).toBe('top');
    expect(list.dataset.xPosition).toBe('center');
    expect(list.dataset.sonnerTheme).toBe('dark');
    expect(list.style.getPropertyValue('--offset-top')).toBe('12px');
    expect(list.style.getPropertyValue('--mobile-offset-top')).toBe('12px');
  });

  it('mobileOffset 을 따로 넘기면 600px 이하 여백에 그 값을 쓴다', async () => {
    const list = await render({
      dark: false,
      position: 'top-center',
      offset: 12,
      mobileOffset: 20,
    });

    expect(list.style.getPropertyValue('--offset-top')).toBe('12px');
    expect(list.style.getPropertyValue('--mobile-offset-top')).toBe('20px');
  });
});
