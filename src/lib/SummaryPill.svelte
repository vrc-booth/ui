<script lang="ts">
  import { IconX } from '@tabler/icons-svelte';
  import type { SummaryPillProps } from './types.js';

  let {
    href,
    target,
    rel,
    onclick,
    dismissLabel,
    ondismiss,
    class: className = '',
    children,
  }: SummaryPillProps = $props();

  const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-brand) dark:focus-visible:outline-(--color-brand-light)';
  const primary = `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium transition-colors hover:bg-neutral-100 hover:text-(--color-brand-deep) dark:hover:bg-neutral-800 dark:hover:text-(--color-brand-light) ${focusRing}`;
</script>

<div
  class="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white p-0.5 text-xs text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 {className}"
>
  {#if href === undefined}
    <button type="button" {onclick} class={primary}>
      {@render children()}
    </button>
  {:else}
    <a {href} {target} {rel} {onclick} class={primary}>
      {@render children()}
    </a>
  {/if}
  {#if ondismiss}
    <button
      type="button"
      aria-label={dismissLabel}
      onclick={ondismiss}
      class="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-200 {focusRing}"
    >
      <IconX aria-hidden="true" class="size-3.5" />
    </button>
  {/if}
</div>
