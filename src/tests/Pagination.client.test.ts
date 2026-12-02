import { mount, unmount } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Pagination from '../lib/Pagination.svelte';

const labels = {
  navigation: 'Pages',
  first: 'First page',
  previous: 'Previous page',
  next: 'Next page',
  last: 'Last page',
};

let target: HTMLDivElement;
let cleanup: (() => void) | undefined;

const render = (props: {
  page: number;
  maxPage: number;
  pendingPage?: number;
  disabled?: boolean;
  variant?: 'default' | 'compact';
  onNavigate?: (page: number) => void;
}) => {
  const mounted = mount(Pagination, {
    target,
    props: { labels, onNavigate: vi.fn(), ...props },
  });
  cleanup = () => unmount(mounted);
};

const pageButton = (label: string) =>
  [...target.querySelectorAll<HTMLButtonElement>('nav button')].find(
    (button) => button.textContent?.trim() === label,
  );

const labelled = (label: string) =>
  target.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);

beforeEach(() => {
  target = document.createElement('div');
  document.body.append(target);
});

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  target.remove();
});

describe('pagination during route navigation', () => {
  it('marks the requested page as current while keeping later choices clickable', () => {
    const onNavigate = vi.fn();
    render({ page: 1, maxPage: 8, pendingPage: 2, onNavigate });

    expect(target.querySelector('nav')?.getAttribute('aria-busy')).toBe('true');
    expect(pageButton('2')?.getAttribute('aria-current')).toBe('page');
    expect(pageButton('3')?.disabled).toBe(false);

    pageButton('3')?.click();
    expect(onNavigate).toHaveBeenCalledWith(3);
  });

  it('uses the committed page when no navigation is pending', () => {
    render({ page: 1, maxPage: 8 });

    expect(pageButton('1')?.getAttribute('aria-current')).toBe('page');
    expect(target.querySelector('nav')?.getAttribute('aria-busy')).toBe(
      'false',
    );
  });
});

describe('pagination edges', () => {
  it('disables first and previous on the first page', () => {
    render({ page: 1, maxPage: 8 });

    expect(labelled(labels.first)?.disabled).toBe(true);
    expect(labelled(labels.previous)?.disabled).toBe(true);
    expect(labelled(labels.next)?.disabled).toBe(false);
    expect(labelled(labels.last)?.disabled).toBe(false);
  });

  it('disables next and last on the last page', () => {
    render({ page: 8, maxPage: 8 });

    expect(labelled(labels.first)?.disabled).toBe(false);
    expect(labelled(labels.previous)?.disabled).toBe(false);
    expect(labelled(labels.next)?.disabled).toBe(true);
    expect(labelled(labels.last)?.disabled).toBe(true);
  });

  it('draws nothing when everything fits on one page', () => {
    render({ page: 1, maxPage: 1 });

    expect(target.querySelector('nav')).toBeNull();
  });
});

describe('compact pagination', () => {
  it('shows only previous, the page count and next', () => {
    render({ page: 3, maxPage: 8, variant: 'compact' });

    const nav = target.querySelector('nav');
    expect(nav?.getAttribute('aria-label')).toBe(labels.navigation);
    expect(
      [...(nav?.querySelectorAll('button') ?? [])].map((button) =>
        button.getAttribute('aria-label'),
      ),
    ).toEqual([labels.previous, labels.next]);
    expect(labelled(labels.first)).toBeNull();
    expect(labelled(labels.last)).toBeNull();
    expect(pageButton('3')).toBeUndefined();
    const count = nav?.querySelector('span');
    expect(count?.textContent?.trim()).toBe('3 / 8');
    expect(count?.classList).toContain('tabular-nums');
  });

  it('moves one page at a time and shows the pending page', () => {
    const onNavigate = vi.fn();
    render({
      page: 3,
      maxPage: 8,
      pendingPage: 4,
      variant: 'compact',
      onNavigate,
    });

    expect(target.querySelector('nav')?.getAttribute('aria-busy')).toBe('true');
    expect(target.querySelector('nav span')?.textContent?.trim()).toBe('4 / 8');
    labelled(labels.next)?.click();
    expect(onNavigate).toHaveBeenCalledWith(5);
  });

  it('disables previous on the first page and next on the last page', () => {
    render({ page: 1, maxPage: 2, variant: 'compact' });
    expect(labelled(labels.previous)?.disabled).toBe(true);
    expect(labelled(labels.next)?.disabled).toBe(false);
    cleanup?.();

    render({ page: 2, maxPage: 2, variant: 'compact' });
    expect(labelled(labels.previous)?.disabled).toBe(false);
    expect(labelled(labels.next)?.disabled).toBe(true);
  });

  it('blocks both buttons when disabled and hides when one page fits', () => {
    render({ page: 3, maxPage: 8, variant: 'compact', disabled: true });
    expect(labelled(labels.previous)?.disabled).toBe(true);
    expect(labelled(labels.next)?.disabled).toBe(true);
    cleanup?.();

    render({ page: 1, maxPage: 1, variant: 'compact' });
    expect(target.querySelector('nav')).toBeNull();
  });
});
