<script lang="ts">
  import { IconChevronDown } from '@tabler/icons-svelte';
  import { Collapsible } from 'bits-ui';
  import type { DisclosureProps } from './types.js';

  let {
    variant = 'icon',
    open = $bindable(false),
    onOpenChange,
    disabled = false,
    trigger,
    triggerLabel,
    children,
    class: className = '',
    contentClass = '',
  }: DisclosureProps = $props();

  const triggerLooks = {
    icon: 'flex min-h-11 min-w-11 items-center justify-center rounded-lg p-2.5 text-neutral-500 transition-colors enabled:hover:bg-neutral-100 enabled:hover:text-(--color-brand) disabled:opacity-50 dark:text-neutral-400 dark:enabled:hover:bg-neutral-900 dark:enabled:hover:text-(--color-brand-light)',
    row: 'flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-brand) enabled:hover:bg-neutral-200 disabled:opacity-50 md:min-h-9 dark:focus-visible:outline-(--color-brand-light) dark:enabled:hover:bg-neutral-800',
  };
</script>

<Collapsible.Root bind:open {onOpenChange} {disabled} class={className}>
  <Collapsible.Trigger aria-label={triggerLabel} class={triggerLooks[variant]}>
    {@render trigger({ open })}
    {#if variant === 'row'}
      <IconChevronDown
        aria-hidden="true"
        class="ml-auto size-3.5 shrink-0 text-neutral-500 opacity-60 transition-transform dark:text-neutral-400 {open
          ? 'rotate-180'
          : ''}"
      />
    {/if}
  </Collapsible.Trigger>
  <Collapsible.Content class={contentClass}>
    {@render children()}
  </Collapsible.Content>
</Collapsible.Root>
