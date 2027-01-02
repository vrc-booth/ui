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

  it.each([
    [null, '0', '0', 'none'],
    [0, '0', '0', 'none'],
    [8, '4.0', '4', 'currentColor'],
    [8.6, '4.5', '4.5', 'currentColor'],
    [10, '5.0', '5', 'currentColor'],
  ] as const)(
    '간략형은 점수 %s를 별 하나와 숫자로 보이고 같은 값을 읽는다',
    (score, visible, spoken, fill) => {
      const target = render({
        variant: 'compact',
        score,
        label: (stars) => `평점 ${stars} / 5`,
      });

      const rating = target.querySelector('[role="img"]');
      expect(rating?.getAttribute('aria-label')).toBe(`평점 ${spoken} / 5`);
      expect(rating?.querySelectorAll('svg')).toHaveLength(1);
      expect(rating?.querySelector('svg')?.getAttribute('fill')).toBe(fill);
      expect(rating?.textContent?.trim()).toBe(visible);
    },
  );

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
