import { createRawSnippet, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import NavLink from '../lib/NavLink.svelte';
import type { NavLinkProps } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const children = createRawSnippet(() => ({
  render: () => '<span>Reviews</span>',
}));

const render = (props: Omit<NavLinkProps, 'children'>) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(NavLink, { target, props: { ...props, children } });
  cleanup = () => unmount(mounted);
  const link = target.querySelector('a');
  if (!link) throw new Error('링크가 없다');
  return link;
};

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('NavLink', () => {
  it('현재 항목만 aria-current="page" 다', () => {
    expect(
      render({ href: '/reviews', current: true }).getAttribute('aria-current'),
    ).toBe('page');
    cleanup?.();
    expect(render({ href: '/reviews' }).hasAttribute('aria-current')).toBe(
      false,
    );
  });

  it('주소와 글자, 바깥 링크 속성을 그대로 그린다', () => {
    const link = render({
      href: 'https://example.com',
      target: '_blank',
      rel: 'external noopener noreferrer',
      title: 'example.com',
    });

    expect(link.getAttribute('href')).toBe('https://example.com');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('external noopener noreferrer');
    expect(link.getAttribute('title')).toBe('example.com');
    expect(link.textContent?.trim()).toBe('Reviews');
  });

  it('누름 최소 높이를 두고 표면에 맞는 올림과 현재 바탕을 쓴다', () => {
    const page = render({ href: '/a' });
    expect(page.classList).toContain('min-h-11');
    expect(page.classList).toContain('hover:bg-neutral-100');
    expect(page.classList).toContain('dark:hover:bg-neutral-900');
    cleanup?.();

    const raised = render({ href: '/a', surface: 'raised' });
    expect(raised.classList).toContain('hover:bg-neutral-100');
    expect(raised.classList).toContain('dark:hover:bg-neutral-800');
    cleanup?.();

    const card = render({ href: '/a', surface: 'card', current: true });
    expect(card.classList).toContain('hover:bg-neutral-200');
    expect(card.classList).toContain('dark:hover:bg-neutral-800');
    expect(card.classList).not.toContain('hover:bg-neutral-100');
    expect(card.classList).toContain('aria-[current=page]:bg-white');
  });
});
