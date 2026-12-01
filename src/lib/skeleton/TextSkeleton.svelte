<script lang="ts">
  import type { TextSkeletonProps } from '../types.js';

  const SLOW_MS = 5000;

  let {
    labels,
    width = 'w-24',
    height = 'h-4',
    class: className = '',
  }: TextSkeletonProps = $props();

  let slow = $state(false);

  $effect(() => {
    const timer = setTimeout(() => (slow = true), SLOW_MS);
    return () => clearTimeout(timer);
  });
</script>

<span
  role="status"
  aria-busy="true"
  aria-live="polite"
  class="inline-flex items-center {className}"
>
  <span
    class="inline-block animate-pulse rounded bg-neutral-200 align-middle dark:bg-neutral-800 {width} {height}"
    aria-hidden="true"
  ></span>
  <span class="sr-only">{labels.loading}</span>
  {#if slow}
    <span class="ml-2 text-xs text-neutral-500 dark:text-neutral-400"
      >{labels.slow}</span
    >
  {/if}
</span>
