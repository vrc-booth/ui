<script lang="ts">
  import type { ProductGridSkeletonProps } from '../types.js';
  import SkeletonShell from './SkeletonShell.svelte';

  let {
    labels,
    count,
    gridClass,
    class: className = '',
  }: ProductGridSkeletonProps = $props();

  const bar = 'rounded bg-neutral-200 dark:bg-neutral-800';
</script>

<SkeletonShell {labels} class={className}>
  <div class={gridClass}>
    {#each { length: count } as _, idx (idx)}
      <div
        class="flex animate-pulse flex-col overflow-hidden rounded-2xl bg-neutral-50 dark:bg-neutral-900"
      >
        <div
          class="aspect-square w-full shrink-0 bg-neutral-200 dark:bg-neutral-800"
        ></div>
        <div class="flex grow flex-col gap-1.5 p-3">
          <div class="flex items-center gap-2">
            <div
              class="size-5 shrink-0 rounded-full bg-neutral-200 dark:bg-neutral-800"
            ></div>
            <div class="{bar} h-3 w-20"></div>
          </div>
          <div class="{bar} h-3 w-14"></div>
          <div class="{bar} h-4 w-full"></div>
          <div class="{bar} h-4 w-2/3"></div>
          <div class="grow"></div>
          <div class="flex items-end justify-between gap-2">
            <div class="{bar} h-3 w-16"></div>
            <div class="{bar} h-4 w-12"></div>
          </div>
        </div>
      </div>
    {/each}
  </div>
</SkeletonShell>
