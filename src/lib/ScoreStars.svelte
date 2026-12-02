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
    countText,
    size = 'sm',
    class: className = '',
  }: ScoreStarsProps = $props();

  const halfStars = $derived(Math.round(((score ?? 0) / 2) * 2) / 2);
  const iconSize = $derived(size === 'md' ? 'size-4' : 'size-3.5');
</script>

<span class="inline-flex items-center gap-0.5 {className}">
  <span role="img" aria-label={label} class="inline-flex items-center gap-0.5">
    {#each { length: 5 } as _, idx (idx)}
      {#if halfStars >= idx + 1}
        <IconStarFilled class="{iconSize} text-amber-500" />
      {:else if halfStars > idx}
        <IconStarHalfFilled class="{iconSize} text-amber-500" />
      {:else}
        <IconStar class="{iconSize} text-neutral-300 dark:text-neutral-600" />
      {/if}
    {/each}
  </span>
  {#if countText}
    <span class="ml-0.5 text-xs text-neutral-500 dark:text-neutral-400"
      >{countText}</span
    >
  {/if}
</span>
