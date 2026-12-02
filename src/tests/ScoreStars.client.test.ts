import { mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import ScoreStars from '../lib/ScoreStars.svelte';
import type { ScoreStarsProps } from '../lib/types.js';

let cleanup: (() => void) | undefined;

const render = (props: ScoreStarsProps) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(ScoreStars, { target, props });
  cleanup = () => unmount(mounted);
  return target;
};

const starKinds = (target: HTMLElement) =>
  [...target.querySelectorAll('[role="img"] svg')].map((icon) => {
    const classes = icon.getAttribute('class') ?? '';
    if (classes.includes('tabler-icon-star-filled')) return 'full';
    if (classes.includes('tabler-icon-star-half-filled')) return 'half';
    return 'empty';
  });

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('ScoreStars', () => {
  it.each([
    [0, ['empty', 'empty', 'empty', 'empty', 'empty']],
    [7, ['full', 'full', 'full', 'half', 'empty']],
    [10, ['full', 'full', 'full', 'full', 'full']],
    [null, ['empty', 'empty', 'empty', 'empty', 'empty']],
  ] as const)('0~10 점수 %s 를 반 별 다섯 개로 그린다', (score, kinds) => {
    const target = render({ score, label: 'Score' });

    expect(starKinds(target)).toEqual(kinds);
  });

  it('별 묶음을 넘긴 이름의 그림으로 알린다', () => {
    const target = render({ score: 8, label: 'Score: 4 / 5' });

    const stars = target.querySelector('[role="img"]');
    expect(stars?.getAttribute('aria-label')).toBe('Score: 4 / 5');
  });

  it('개수 글자는 넘길 때만 별 묶음 밖에 보인다', () => {
    const withCount = render({ score: 8, label: 'Score', countText: '(42)' });
    expect(withCount.textContent?.trim()).toBe('(42)');
    expect(withCount.querySelector('[role="img"]')?.textContent?.trim()).toBe(
      '',
    );
    cleanup?.();

    const withoutCount = render({ score: 8, label: 'Score' });
    expect(withoutCount.textContent?.trim()).toBe('');
  });

  it.each([
    ['sm', 'size-3.5'],
    ['md', 'size-4'],
  ] as const)('크기 %s 는 별 아이콘을 %s 로 그린다', (size, iconSize) => {
    const target = render({ score: 6, label: 'Score', size });

    const icons = [...target.querySelectorAll('[role="img"] svg')];
    expect(icons).toHaveLength(5);
    expect(icons.every((icon) => icon.classList.contains(iconSize))).toBe(true);
  });
});
