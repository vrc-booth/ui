<script lang="ts">
  import Tooltip from '../lib/Tooltip.svelte';
</script>

<Tooltip text="Dark mode">
  {#snippet children({ props })}
    <button {...props} type="button" aria-label="Dark mode">D</button>
  {/snippet}
</Tooltip>
