<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { LoadingLabels } from '../types.js';

  const SLOW_MS = 5000;

  type Props = {
    labels: LoadingLabels;
    class?: string;
    children: Snippet;
  };

  let { labels, class: className = '', children }: Props = $props();

  let slow = $state(false);

  $effect(() => {
    const timer = setTimeout(() => (slow = true), SLOW_MS);
    return () => clearTimeout(timer);
  });
</script>

<div role="status" aria-busy="true" aria-live="polite" class={className}>
  <span class="sr-only">{labels.loading}</span>
  {@render children()}
  {#if slow}
    <p class="mt-3 text-sm text-neutral-500 dark:text-neutral-400">
      {labels.slow}
    </p>
  {/if}
</div>
