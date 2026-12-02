<script lang="ts">
  import { Tooltip as TooltipPrimitive } from 'bits-ui';
  import type { TooltipProps } from './types.js';

  let { text, children }: TooltipProps = $props();
</script>

<TooltipPrimitive.Provider delayDuration={200}>
  <TooltipPrimitive.Root>
    <TooltipPrimitive.Trigger>
      {#snippet child({ props })}
        {@render children({ props })}
      {/snippet}
    </TooltipPrimitive.Trigger>
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={8}
        class="z-[9999] rounded-md bg-neutral-900 px-2 py-1 text-xs font-medium text-white dark:bg-white dark:text-neutral-900"
      >
        {text}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  </TooltipPrimitive.Root>
</TooltipPrimitive.Provider>
