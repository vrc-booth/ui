<script lang="ts">
  import Switch from '../lib/Switch.svelte';

  let { disabled }: { disabled: boolean } = $props();
  let checked = $state(false);
</script>

<Switch {checked} {disabled} onCheckedChange={(next) => (checked = next)}>
  <span>Auto translate</span>
</Switch>
