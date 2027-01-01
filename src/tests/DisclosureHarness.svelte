<script lang="ts">
  import Disclosure from '../lib/Disclosure.svelte';

  let {
    variant,
    disabled = false,
    onOpenChange,
  }: {
    variant?: 'icon' | 'row';
    disabled?: boolean;
    onOpenChange?: (open: boolean) => void;
  } = $props();

  let open = $state(false);
</script>

<Disclosure
  {variant}
  bind:open
  {disabled}
  {onOpenChange}
  triggerLabel="Filters"
>
  {#snippet trigger({ open })}
    <span>{open ? 'Hide' : 'Show'}</span>
  {/snippet}
  <p>Panel body</p>
</Disclosure>
