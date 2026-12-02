<script lang="ts">
  import { Toaster } from 'svelte-sonner';
  import type { ToasterProps } from './types.js';

  let {
    dark,
    position = 'bottom-right',
    offset,
    mobileOffset,
  }: ToasterProps = $props();
</script>

<Toaster
  theme={dark ? 'dark' : 'light'}
  {position}
  {offset}
  mobileOffset={mobileOffset ?? offset}
/>

<style>
  :global([data-sonner-toaster]) {
    --border-radius: 0.75rem !important;
  }

  :global([data-sonner-toaster][data-sonner-theme='light']) {
    --normal-bg: #ffffff !important;
    --normal-border: transparent !important;
    --normal-text: #171717 !important;
  }

  :global([data-sonner-toaster][data-sonner-theme='dark']) {
    --normal-bg: #262626 !important;
    --normal-border: transparent !important;
    --normal-text: #ffffff !important;
  }

  :global([data-sonner-toast]) {
    box-shadow: 0 8px 24px -4px rgb(0 0 0 / 0.15) !important;
  }

  :global([data-sonner-toast]:focus-visible) {
    box-shadow: 0 0 0 2px var(--normal-text) !important;
  }
</style>
