import { mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import BackLink from '../lib/BackLink.svelte';

let cleanup: (() => void) | undefined;

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('BackLink', () => {
  it('돌아갈 주소와 글자를 그리고 부르는 쪽 클래스를 더한다', () => {
    const target = document.createElement('div');
    document.body.append(target);
    const mounted = mount(BackLink, {
      target,
      props: { href: '/shop/1', label: 'Back to shop', class: 'mb-4' },
    });
    cleanup = () => unmount(mounted);
    const link = target.querySelector('a');

    expect(link?.getAttribute('href')).toBe('/shop/1');
    expect(link?.textContent?.trim()).toBe('Back to shop');
    expect(link?.querySelector('svg')).not.toBeNull();
    expect(link?.classList).toContain('mb-4');
    expect(link?.classList).toContain('min-h-11');
  });
});
