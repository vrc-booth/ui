<script lang="ts">
  import type { ListSkeletonProps } from '../types.js';
  import SkeletonShell from './SkeletonShell.svelte';

  let {
    labels,
    count,
    lines = 2,
    avatar = false,
    class: className = '',
  }: ListSkeletonProps = $props();

  const bar = 'rounded bg-neutral-200 dark:bg-neutral-800';
</script>

<SkeletonShell {labels} class={className}>
  <div class="flex flex-col gap-3">
    {#each { length: count } as _, idx (idx)}
      <div
        class="flex animate-pulse flex-col gap-2 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-900"
      >
        <div class="flex items-center gap-2">
          {#if avatar}
            <div
              class="size-8 shrink-0 rounded-full bg-neutral-200 dark:bg-neutral-800"
            ></div>
          {/if}
          <div class="{bar} h-4 w-full"></div>
        </div>
        {#each { length: lines } as _, lineIdx (lineIdx)}
          <div
            class="{bar} h-3.5 {lineIdx === lines - 1 ? 'w-2/3' : 'w-full'}"
          ></div>
        {/each}
      </div>
    {/each}
  </div>
</SkeletonShell>
