import { mount, unmount } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Pagination from '../lib/Pagination.svelte';

let target: HTMLDivElement;
let cleanup: (() => void) | undefined;

const pageNumbers = () =>
  [...target.querySelectorAll<HTMLButtonElement>('nav button')]
    .map((button) => button.textContent?.trim())
    .filter((text) => text !== '');

const render = (page: number, maxPage: number) => {
  const mounted = mount(Pagination, {
    target,
    props: {
      page,
      maxPage,
      labels: {
        navigation: 'Pages',
        first: 'First page',
        previous: 'Previous page',
        next: 'Next page',
        last: 'Last page',
      },
      onNavigate: vi.fn(),
    },
  });
  cleanup = () => unmount(mounted);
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

describe('pagination when the current page is past the last page', () => {
  it('keeps page numbers near the last page when the page is just past it', () => {
    render(5, 3);
    expect(pageNumbers()).toEqual(['1', '2', '3']);
  });

  it('keeps page numbers near the last page when the page is far past it', () => {
    render(10, 3);
    expect(pageNumbers()).toEqual(['1', '2', '3']);
  });

  it('keeps page numbers starting from 1 when the page is below 1', () => {
    render(0, 8);
    expect(pageNumbers()).toEqual(['1', '2', '3', '4']);
    cleanup?.();

    render(-5, 8);
    expect(pageNumbers()).toEqual(['1', '2', '3', '4']);
    expect(target.querySelector('nav')?.textContent).not.toContain('… …');
  });
});
