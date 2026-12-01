<script lang="ts">
  import { DropdownMenu } from 'bits-ui';
  import type { MenuProps } from './types.js';

  let {
    open = $bindable(false),
    onOpenChange,
    align = 'end',
    trigger,
    children,
    contentClass = '',
  }: MenuProps = $props();
</script>

<DropdownMenu.Root bind:open {onOpenChange}>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      {@render trigger({ props })}
    {/snippet}
  </DropdownMenu.Trigger>

  <DropdownMenu.Portal>
    <DropdownMenu.Content
      {align}
      sideOffset={8}
      collisionPadding={8}
      class={`z-[9999] max-h-[var(--bits-dropdown-menu-content-available-height)] min-w-[10rem] overflow-y-auto rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 ${contentClass}`}
    >
      {@render children()}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
