import { mount, unmount } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import LoadError from '../lib/LoadError.svelte';

const target = document.createElement('div');
document.body.append(target);
let cleanup: (() => void) | undefined;
const onretry = vi.fn();

const render = (props: {
  variant?: 'inline' | 'block';
  pending?: boolean;
  surface?: 'page' | 'card';
}) => {
  const component = mount(LoadError, {
    target,
    props: {
      labels: { message: 'Could not load tokens.', retry: 'Retry' },
      pending: false,
      onretry,
      ...props,
    },
  });
  cleanup = () => unmount(component);
};

const alert = () => target.querySelector('[role="alert"]');
const retryButton = () => target.querySelector<HTMLButtonElement>('button');

beforeEach(() => {
  onretry.mockReset();
  target.replaceChildren();
});

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
});

describe('불러오기 실패 안내', () => {
  it('기본은 스스로 알리는 한 줄이고 다시 시도를 부른다', () => {
    render({});

    expect(alert()?.textContent).toContain('Could not load tokens.');
    retryButton()?.click();
    expect(onretry).toHaveBeenCalledTimes(1);
  });

  it('block 은 감싼 live 영역이 알리므로 따로 알리지 않고 제목과 다시 시도를 둔다', () => {
    render({ variant: 'block' });

    expect(target.querySelector('[role]')).toBeNull();
    expect(target.querySelector('p')?.textContent?.trim()).toBe(
      'Could not load tokens.',
    );
    expect(retryButton()?.textContent?.trim()).toBe('Retry');
    retryButton()?.click();
    expect(onretry).toHaveBeenCalledTimes(1);
  });

  it('block 의 다시 시도는 브랜드 채움이 아닌 중립 2차 버튼이다', () => {
    render({ variant: 'block' });

    const classes = retryButton()?.classList;
    expect(classes).toContain('bg-neutral-100');
    expect(classes).not.toContain('bg-(--color-brand)');
  });

  it.each(['inline', 'block'] as const)(
    '%s 를 카드 안에 두면 다시 시도가 카드 안 2차 채움이다',
    (variant) => {
      render({ variant, surface: 'card' });

      const classes = retryButton()?.classList;
      expect(classes).toContain('bg-neutral-200');
      expect(classes).not.toContain('bg-neutral-100');
    },
  );

  it('재시도 중에는 두 변형 모두 버튼을 잠근다', () => {
    render({ variant: 'block', pending: true });
    expect(retryButton()?.disabled).toBe(true);
    cleanup?.();

    render({ pending: true });
    expect(retryButton()?.disabled).toBe(true);
  });
});
