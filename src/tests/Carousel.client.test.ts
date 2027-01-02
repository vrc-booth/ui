import { flushSync, mount, unmount } from 'svelte';
import { fromStore, writable } from 'svelte/store';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import CarouselHarness from './CarouselHarness.svelte';

let target: HTMLDivElement;
let mounted: ReturnType<typeof mount>;

beforeEach(() => {
  target = document.createElement('div');
  document.body.append(target);
});

afterEach(async () => {
  await unmount(mounted);
  target.remove();
});

const render = (ids = ['one', 'two', 'three']) => {
  const onopen = vi.fn();
  mounted = mount(CarouselHarness, { target, props: { ids, onopen } });
  flushSync();
  return onopen;
};

const link = () => target.querySelector('a')!;
const button = (label: string) =>
  target.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!;
const key = (node: Element, value: string, options: KeyboardEventInit = {}) => {
  const event = new KeyboardEvent('keydown', {
    bubbles: true,
    cancelable: true,
    key: value,
    ...options,
  });
  node.dispatchEvent(event);
  flushSync();
  return event.defaultPrevented;
};
const touch = (
  type: string,
  x: number,
  y = 0,
  options: PointerEventInit = {},
) => {
  link().dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      pointerType: 'touch',
      isPrimary: true,
      pointerId: 1,
      clientX: x,
      clientY: y,
      ...options,
    }),
  );
  flushSync();
};
const tap = () =>
  link().dispatchEvent(
    new MouseEvent('click', { detail: 1, bubbles: true, cancelable: true }),
  );

it('빈 목록에서는 영역도 그리지 않는다', () => {
  render([]);
  expect(target.children).toHaveLength(0);
});

it('한 항목이면 링크만 두고 키보드와 터치 조작을 가로채지 않는다', () => {
  const open = render(['only']);
  expect(target.querySelector('button, [aria-live]')).toBeNull();
  expect(key(link(), 'ArrowRight')).toBe(false);
  touch('pointerdown', 100);
  touch('pointerup', 10);
  tap();
  expect(open).toHaveBeenCalledOnce();
});

it('버튼은 순환하고 현재 항목만 노출하며 위치를 읽힌다', () => {
  render();
  expect(target.querySelectorAll('a')).toHaveLength(1);
  const previous = button('이전');
  previous.focus();
  previous.click();
  flushSync();
  expect(document.activeElement).toBe(previous);
  expect(link().getAttribute('href')).toBe('/three');
  expect(target.querySelector('[aria-live="polite"]')?.textContent).toContain(
    '3개 중 3번째',
  );
  button('다음').click();
  flushSync();
  expect(link().textContent).toBe('one');
});

it('링크와 버튼에서 방향키와 Home, End를 처리하고 포커스를 유지한다', () => {
  render();
  const anchor = link();
  anchor.focus();
  expect(key(anchor, 'ArrowRight')).toBe(true);
  expect(link().textContent).toBe('two');
  expect(document.activeElement).toBe(anchor);
  expect(key(anchor, 'End')).toBe(true);
  expect(link().textContent).toBe('three');
  expect(key(button('이전'), 'ArrowLeft')).toBe(true);
  expect(link().textContent).toBe('two');
  expect(key(button('다음'), 'Home')).toBe(true);
  expect(link().textContent).toBe('one');
  expect(key(anchor, 'ArrowRight', { altKey: true })).toBe(false);
  expect(key(anchor, 'Tab')).toBe(false);
  expect(link().textContent).toBe('one');
});

it('가로로 밀면 한 장만 넘기고 뒤따르는 클릭만 막는다', () => {
  const open = render();
  touch('pointerdown', 110, 10);
  touch('pointerup', 20, 15);
  expect(link().textContent).toBe('two');
  tap();
  expect(open).not.toHaveBeenCalled();
  touch('pointerdown', 20);
  touch('pointerup', 20);
  tap();
  expect(open).toHaveBeenCalledOnce();
  touch('pointerdown', 20);
  touch('pointerup', 70);
  expect(link().textContent).toBe('one');
});

it('세로 스크롤, 짧은 터치와 취소, 다중 터치에 반응하지 않는다', () => {
  render();
  touch('pointerdown', 110);
  touch('pointerup', 10, 160);
  touch('pointerdown', 110);
  touch('pointerup', 80);
  touch('pointerdown', 110);
  touch('pointercancel', 10);
  touch('pointerup', 10);
  touch('pointerdown', 110);
  touch('pointerdown', 100, 0, { pointerId: 2, isPrimary: false });
  touch('pointerup', 10);
  expect(link().textContent).toBe('one');
});

it('목록이 바뀌면 선택한 항목을 찾고 넘김 단추가 사라지면 본문에 초점을 둔다', () => {
  const ids = fromStore(writable(['one', 'two', 'three']));
  mounted = mount(CarouselHarness, {
    target,
    props: {
      get ids() {
        return ids.current;
      },
      onopen: vi.fn(),
    },
  });
  flushSync();
  const next = button('다음');
  next.focus();
  next.click();
  flushSync();
  ids.current = ['three', 'one', 'two'];
  flushSync();
  expect(link().textContent).toBe('two');
  expect(target.textContent).toContain('3개 중 3번째');
  ids.current = ['one'];
  flushSync();
  expect(link().textContent).toBe('one');
  expect(target.querySelector('button')).toBeNull();
  expect(document.activeElement).toBe(link());
  expect(key(link(), 'ArrowLeft')).toBe(false);
  ids.current = [];
  flushSync();
  expect(target.children).toHaveLength(0);
});
