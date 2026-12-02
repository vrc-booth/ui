<script lang="ts">
  import { Dialog as DialogPrimitive } from 'bits-ui';
  import type { DialogProps } from './types.js';

  let {
    open = $bindable(false),
    onOpenChange,
    trigger,
    title,
    titleClass = 'text-xl font-bold',
    children,
    variant = 'default',
    focusAfterClose,
  }: DialogProps = $props();

  const panelClass = {
    default:
      'w-[calc(100%-2rem)] max-w-sm overflow-auto rounded-xl px-4 py-3 dark:bg-neutral-900',
    wide: 'flex w-[calc(100%-2.5rem)] max-w-2xl flex-col overflow-hidden rounded-2xl p-4 dark:bg-(--color-surface)',
  };

  const moveFocus = (event: Event) => {
    if (!focusAfterClose?.isConnected) return;
    event.preventDefault();
    focusAfterClose.focus();
  };
</script>

<DialogPrimitive.Root bind:open {onOpenChange}>
  {#if trigger}
    <DialogPrimitive.Trigger>
      {@render trigger()}
    </DialogPrimitive.Trigger>
  {/if}

  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay
      class="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm"
    />
    <DialogPrimitive.Content
      onCloseAutoFocus={moveFocus}
      class="fixed top-1/2 left-1/2 z-[9999] max-h-[calc(100%-2.5rem)] -translate-x-1/2 -translate-y-1/2 border border-neutral-200 bg-white dark:border-neutral-800 dark:text-white {panelClass[
        variant
      ]}"
    >
      <DialogPrimitive.Title class={titleClass}>
        {@render title()}
      </DialogPrimitive.Title>
      {@render children()}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
</DialogPrimitive.Root>
