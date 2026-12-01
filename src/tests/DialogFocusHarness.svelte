<script lang="ts">
  import Dialog from '../lib/Dialog.svelte';

  let { moveFocus }: { moveFocus: boolean } = $props();

  let open = $state(false);
  let next = $state<HTMLButtonElement | null>(null);
</script>

<Dialog bind:open focusAfterClose={moveFocus ? next : null}>
  {#snippet trigger()}Open{/snippet}
  {#snippet title()}Delete item{/snippet}
  <button type="button" onclick={() => (open = false)}>Confirm</button>
</Dialog>
<button type="button" bind:this={next}>Next item</button>
