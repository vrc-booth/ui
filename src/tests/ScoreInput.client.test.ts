import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ScoreInputHarness from './ScoreInputHarness.svelte';

let cleanup: (() => void) | undefined;

const render = (props: {
  initial?: number;
  disabled?: boolean;
  size?: 'default' | 'compact';
  clearLabel?: string;
  onchange?: (score: number) => void;
}) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(ScoreInputHarness, { target, props });
  cleanup = () => unmount(mounted);
  const slider = target.querySelector<HTMLElement>('[role="slider"]');
  if (!slider) throw new Error('slider missing');
  return { target, slider };
};

const press = (slider: HTMLElement, key: string) => {
  slider.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  flushSync();
};

const clickStar = (slider: HTMLElement, index: number, rightHalf: boolean) => {
  const star = slider.querySelectorAll('button')[index];
  star.dispatchEvent(
    new MouseEvent('click', { clientX: rightHalf ? 1 : 0, bubbles: true }),
  );
  flushSync();
};

const bound = (target: HTMLElement) =>
  Number(target.querySelector('output')?.textContent);

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('ScoreInput', () => {
  it('0~5 슬라이더로 알리고 값 글자를 붙인다', () => {
    const { target, slider } = render({ initial: 7 });

    expect(slider.getAttribute('aria-label')).toBe('Rate');
    expect(slider.getAttribute('aria-valuemin')).toBe('0');
    expect(slider.getAttribute('aria-valuemax')).toBe('5');
    expect(slider.getAttribute('aria-valuenow')).toBe('3.5');
    expect(slider.getAttribute('aria-valuetext')).toBe('3.5 / 5');
    expect(target.textContent).toContain('3.5 / 5');
  });

  it.each([
    ['ArrowRight', 5, 6],
    ['ArrowUp', 5, 6],
    ['ArrowLeft', 5, 4],
    ['ArrowDown', 5, 4],
    ['Home', 5, 0],
    ['End', 5, 10],
    ['ArrowRight', 10, 10],
    ['ArrowLeft', 0, 0],
  ] as const)('%s 는 %s 점을 %s 점으로 바꾼다', (key, initial, expected) => {
    const onchange = vi.fn();
    const { target, slider } = render({ initial, onchange });

    press(slider, key);

    expect(bound(target)).toBe(expected);
    expect(onchange).toHaveBeenLastCalledWith(expected);
  });

  it('별의 왼쪽 반을 누르면 반 별, 오른쪽 반을 누르면 온 별이다', () => {
    const { target, slider } = render({});

    clickStar(slider, 2, false);
    expect(bound(target)).toBe(5);

    clickStar(slider, 2, true);
    expect(bound(target)).toBe(6);
  });

  it('포인터를 올린 별까지 미리 보이고 떠나면 원래 점수로 돌아온다', () => {
    const { slider } = render({ initial: 2 });
    const filled = () =>
      slider.querySelectorAll('.tabler-icon-star-filled').length;

    slider
      .querySelectorAll('button')[3]
      .dispatchEvent(
        new MouseEvent('mousemove', { clientX: 1, bubbles: true }),
      );
    flushSync();
    expect(filled()).toBe(4);

    slider.dispatchEvent(new MouseEvent('mouseleave'));
    flushSync();
    expect(filled()).toBe(1);
  });

  it('미리보기 중 비활성화되었다가 풀리면 이전 미리보기가 남지 않는다', () => {
    const { target, slider } = render({ initial: 2 });
    const filled = () =>
      slider.querySelectorAll('.tabler-icon-star-filled').length;
    const toggleDisabled = () => {
      target
        .querySelector<HTMLButtonElement>('[data-toggle-disabled]')
        ?.click();
      flushSync();
    };

    slider
      .querySelectorAll('button')[3]
      .dispatchEvent(
        new MouseEvent('mousemove', { clientX: 1, bubbles: true }),
      );
    flushSync();
    expect(filled()).toBe(4);

    toggleDisabled();
    expect(filled()).toBe(1);

    toggleDisabled();
    expect(filled()).toBe(1);
  });

  it('지우기 이름을 넘기면 점수가 있을 때만 지우기를 보인다', () => {
    const { target } = render({ initial: 4 });
    const clear = () =>
      [...target.querySelectorAll('button')].find(
        (button) => button.textContent?.trim() === 'Clear',
      );

    clear()?.click();
    flushSync();

    expect(bound(target)).toBe(0);
    expect(clear()).toBeUndefined();
  });

  it('비활성이면 흐리고 키, 누름, 지우기가 점수를 바꾸지 않는다', () => {
    const onchange = vi.fn();
    const { target, slider } = render({ initial: 4, disabled: true, onchange });

    press(slider, 'ArrowRight');
    clickStar(slider, 4, true);

    expect(bound(target)).toBe(4);
    expect(onchange).not.toHaveBeenCalled();
    expect(slider.getAttribute('aria-disabled')).toBe('true');
    expect(slider.parentElement?.classList).toContain('opacity-50');
    expect(target.textContent).not.toContain('Clear');
  });

  it.each([
    ['default', 'size-6'],
    ['compact', 'size-5'],
  ] as const)('크기 %s 는 별을 %s 로 그린다', (size, iconSize) => {
    const { slider } = render({ size });

    const icons = [...slider.querySelectorAll('svg')];
    expect(icons).toHaveLength(5);
    expect(icons.every((icon) => icon.classList.contains(iconSize))).toBe(true);
  });
});
