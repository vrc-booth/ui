<script lang="ts">
  import { Collapsible } from 'bits-ui';
  import type { DisclosureProps } from './types.js';

  let {
    open = $bindable(false),
    onOpenChange,
    disabled = false,
    trigger,
    triggerLabel,
    children,
    class: className = '',
    contentClass = '',
  }: DisclosureProps = $props();
</script>

<Collapsible.Root bind:open {onOpenChange} {disabled} class={className}>
  <Collapsible.Trigger
    aria-label={triggerLabel}
    class="flex min-h-11 min-w-11 items-center justify-center rounded-lg p-2.5 text-neutral-500 transition-colors enabled:hover:bg-neutral-100 enabled:hover:text-(--color-brand) disabled:opacity-50 dark:text-neutral-400 dark:enabled:hover:bg-neutral-900 dark:enabled:hover:text-(--color-brand-light)"
  >
    {@render trigger({ open })}
  </Collapsible.Trigger>
  <Collapsible.Content class={contentClass}>
    {@render children()}
  </Collapsible.Content>
</Collapsible.Root>
