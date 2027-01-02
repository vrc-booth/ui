<script lang="ts">
  import {
    IconStar,
    IconStarFilled,
    IconStarHalfFilled,
  } from '@tabler/icons-svelte';
  import type { ScoreStarsProps } from './types.js';

  let {
    score,
    label,
    variant = 'stars',
    countText,
    size = 'sm',
    class: className = '',
  }: ScoreStarsProps = $props();

  const halfStars = $derived(Math.round(score ?? 0) / 2);
  const accessibleLabel = $derived(
    typeof label === 'function' ? label(halfStars) : label,
  );
  const iconSize = $derived(size === 'md' ? 'size-4' : 'size-3.5');
</script>

<span class="inline-flex items-center gap-0.5 {className}">
  <span
    role="img"
    aria-label={accessibleLabel}
    class="inline-flex items-center gap-0.5"
  >
    {#if variant === 'compact'}
      {#if halfStars > 0}
        <IconStarFilled
          aria-hidden="true"
          class="size-3 shrink-0 text-amber-500"
        />
      {:else}
        <IconStar
          aria-hidden="true"
          class="size-3 shrink-0 text-neutral-400 dark:text-neutral-600"
        />
      {/if}
      <span aria-hidden="true" class="text-xs tabular-nums"
        >{halfStars === 0 ? '0' : halfStars.toFixed(1)}</span
      >
    {:else}
      {#each { length: 5 } as _, idx (idx)}
        {#if halfStars >= idx + 1}
          <IconStarFilled class="{iconSize} text-amber-500" />
        {:else if halfStars > idx}
          <IconStarHalfFilled class="{iconSize} text-amber-500" />
        {:else}
          <IconStar class="{iconSize} text-neutral-300 dark:text-neutral-600" />
        {/if}
      {/each}
    {/if}
  </span>
  {#if countText}
    <span class="ml-0.5 text-xs text-neutral-500 dark:text-neutral-400"
      >{countText}</span
    >
  {/if}
</span>
