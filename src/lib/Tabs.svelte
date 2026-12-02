<script lang="ts">
  import type { TabsProps } from './types.js';

  let { items, current, class: className = '' }: TabsProps = $props();

  const tabClass =
    '-mb-px border-b-2 border-transparent px-4 py-2.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-brand) aria-[current=page]:border-(--color-brand) aria-[current=page]:font-semibold aria-[current=page]:text-(--color-brand) dark:text-neutral-400 dark:hover:text-neutral-200 dark:focus-visible:outline-(--color-brand-light) dark:aria-[current=page]:border-(--color-brand-light) dark:aria-[current=page]:text-(--color-brand-light)';
</script>

<div
  class="mb-4 flex gap-1 border-b border-neutral-200 dark:border-neutral-800 {className}"
>
  {#each items as item (item.key)}
    {@const ariaCurrent = item.key === current ? 'page' : undefined}
    {#if 'href' in item}
      <a href={item.href} aria-current={ariaCurrent} class={tabClass}
        >{item.label}</a
      >
    {:else}
      <button
        type="button"
        onclick={item.onselect}
        aria-current={ariaCurrent}
        class={tabClass}>{item.label}</button
      >
    {/if}
  {/each}
</div>
