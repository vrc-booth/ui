import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DisclosureHarness from './DisclosureHarness.svelte';

let cleanup: (() => void) | undefined;

const render = (props: {
  variant?: 'icon' | 'row';
  disabled?: boolean;
  onOpenChange?: (open: boolean) => void;
}) => {
  const target = document.createElement('div');
  document.body.append(target);
  const mounted = mount(DisclosureHarness, { target, props });
  cleanup = () => unmount(mounted);
  flushSync();
  const trigger = target.querySelector('button');
  if (!trigger) throw new Error('트리거가 없다');
  const body = () => target.querySelector('p')?.closest('[hidden]') === null;
  return { trigger, body };
};

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.replaceChildren();
});

describe('Disclosure', () => {
  it('트리거를 누르면 열리고 다시 누르면 닫힌다', async () => {
    const onOpenChange = vi.fn();
    const { trigger, body } = render({ onOpenChange });
    expect(trigger.getAttribute('aria-label')).toBe('Filters');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.textContent?.trim()).toBe('Show');
    expect(body()).toBe(false);

    trigger.click();
    flushSync();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(trigger.textContent?.trim()).toBe('Hide');
    expect(body()).toBe(true);

    trigger.click();
    flushSync();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    await vi.waitFor(() => expect(body()).toBe(false));
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it('비활성이면 눌러도 열리지 않는다', () => {
    const { trigger, body } = render({ disabled: true });

    trigger.click();
    flushSync();

    expect(trigger.disabled).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(body()).toBe(false);
  });

  it('트리거는 누름 최소 44px 의 아이콘 버튼이다', () => {
    const { trigger } = render({});

    expect(trigger.classList).toContain('min-h-11');
    expect(trigger.classList).toContain('min-w-11');
    expect(trigger.classList).toContain('rounded-lg');
  });

  it('아이콘 변형은 화살표를 그리지 않는다', () => {
    const { trigger } = render({});

    expect(trigger.querySelector('svg')).toBeNull();
  });

  it('줄 변형은 전체 너비 버튼이고 모바일 44px, 데스크톱 36px 이다', () => {
    const { trigger } = render({ variant: 'row' });

    expect([...trigger.classList]).toEqual(
      expect.arrayContaining([
        'w-full',
        'text-left',
        'min-h-11',
        'md:min-h-9',
        'focus-visible:outline-2',
      ]),
    );
    expect(trigger.classList).not.toContain('justify-center');
  });

  it('줄 변형은 끝에 장식 화살표를 두고 펼침 상태에 맞춰 돌린다', async () => {
    const { trigger, body } = render({ variant: 'row' });
    const chevron = trigger.querySelector('svg');
    if (!chevron) throw new Error('화살표가 없다');
    expect(trigger.lastElementChild).toBe(chevron);
    expect(chevron.getAttribute('aria-hidden')).toBe('true');
    expect(chevron.classList).not.toContain('rotate-180');

    trigger.click();
    flushSync();
    expect(chevron.classList).toContain('rotate-180');
    expect(body()).toBe(true);

    trigger.click();
    flushSync();
    expect(chevron.classList).not.toContain('rotate-180');
    await vi.waitFor(() => expect(body()).toBe(false));
  });

  it('줄 변형도 접힌 내용을 DOM 에 숨겨 두고 트리거가 그 영역을 가리킨다', () => {
    const { trigger } = render({ variant: 'row' });
    const content = document.querySelector('p')?.closest('[hidden]');

    expect(content?.textContent).toContain('Panel body');
    expect(content?.id).toBeTruthy();
    expect(trigger.getAttribute('aria-controls')).toBe(content?.id);
  });

  it('줄 변형도 비활성이면 눌러도 열리지 않는다', () => {
    const { trigger, body } = render({ variant: 'row', disabled: true });

    trigger.click();
    flushSync();

    expect(trigger.disabled).toBe(true);
    expect(body()).toBe(false);
  });
});
