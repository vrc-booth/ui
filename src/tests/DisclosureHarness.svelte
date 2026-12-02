<script lang="ts">
  import Disclosure from '../lib/Disclosure.svelte';

  let {
    disabled = false,
    onOpenChange,
  }: { disabled?: boolean; onOpenChange?: (open: boolean) => void } = $props();

  let open = $state(false);
</script>

<Disclosure bind:open {disabled} {onOpenChange} triggerLabel="Filters">
  {#snippet trigger({ open })}
    <span>{open ? 'Hide' : 'Show'}</span>
  {/snippet}
  <p>Panel body</p>
</Disclosure>
