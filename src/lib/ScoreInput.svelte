<script lang="ts">
  import {
    IconStar,
    IconStarFilled,
    IconStarHalfFilled,
  } from '@tabler/icons-svelte';
  import type { ScoreInputProps } from './types.js';

  let {
    score = $bindable(),
    label,
    valueText,
    clearLabel,
    disabled = false,
    size = 'default',
    onchange,
    class: className = '',
  }: ScoreInputProps = $props();

  const looks = {
    default: { star: 'size-6', button: 'p-1.5', value: 'text-sm' },
    compact: {
      star: 'size-5',
      button:
        'inline-flex min-h-11 min-w-11 items-center justify-center md:min-h-0 md:min-w-0 md:p-1',
      value: 'text-xs',
    },
  };

  const look = $derived(looks[size]);
  const shownValue = $derived(valueText ?? `${(score / 2).toFixed(1)} / 5`);

  let previewScore = $state<number | null>(null);
  const displayScore = $derived(disabled ? score : (previewScore ?? score));

  $effect(() => {
    if (disabled) previewScore = null;
  });

  const clamp = (value: number) => Math.max(0, Math.min(10, value));

  const setScore = (next: number) => {
    if (disabled) return;
    score = next;
    onchange?.(next);
  };

  const pointedScore = (
    idx: number,
    event: MouseEvent & { currentTarget: HTMLElement },
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const rightHalf = event.clientX - rect.left > rect.width / 2;
    return clamp(idx * 2 + (rightHalf ? 2 : 1));
  };

  const preview = (
    idx: number,
    event: MouseEvent & { currentTarget: HTMLElement },
  ) => {
    if (disabled) return;
    previewScore = pointedScore(idx, event);
  };

  const keyScores: Record<string, (current: number) => number> = {
    ArrowRight: (current) => current + 1,
    ArrowUp: (current) => current + 1,
    ArrowLeft: (current) => current - 1,
    ArrowDown: (current) => current - 1,
    Home: () => 0,
    End: () => 10,
  };

  const handleKeydown = (event: KeyboardEvent) => {
    const next = keyScores[event.key];
    if (next === undefined || disabled) return;
    event.preventDefault();
    setScore(clamp(next(score)));
  };
</script>

<div
  class="flex flex-wrap items-center gap-x-2 gap-y-1 {disabled
    ? 'opacity-50'
    : ''} {className}"
>
  <div
    class="flex gap-0.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-brand)"
    role="slider"
    tabindex="0"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={5}
    aria-valuenow={score / 2}
    aria-valuetext={shownValue}
    aria-disabled={disabled ? 'true' : undefined}
    onkeydown={handleKeydown}
    onmouseleave={() => (previewScore = null)}
  >
    {#each { length: 5 } as _, idx (idx)}
      <button
        type="button"
        class="{disabled ? '' : 'cursor-pointer'} {look.button}"
        {disabled}
        onclick={(event) => setScore(pointedScore(idx, event))}
        onmousemove={(event) => preview(idx, event)}
        tabindex="-1"
        aria-hidden="true"
      >
        {#if displayScore >= (idx + 1) * 2}
          <IconStarFilled class="{look.star} text-amber-500" />
        {:else if displayScore === idx * 2 + 1}
          <IconStarHalfFilled class="{look.star} text-amber-500" />
        {:else}
          <IconStar
            class="{look.star} text-neutral-300 dark:text-neutral-600"
          />
        {/if}
      </button>
    {/each}
  </div>
  <span
    class="{look.value} whitespace-nowrap text-neutral-500 dark:text-neutral-400"
    >{shownValue}</span
  >
  {#if clearLabel && score > 0 && !disabled}
    <button
      type="button"
      onclick={() => setScore(0)}
      class="text-xs font-medium whitespace-nowrap text-neutral-500 hover:text-neutral-600 hover:underline dark:text-neutral-400 dark:hover:text-neutral-300"
    >
      {clearLabel}
    </button>
  {/if}
</div>
