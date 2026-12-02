<script lang="ts">
  import NavigationProgress from '../lib/NavigationProgress.svelte';

  let pending = $state(false);
</script>

<button type="button" onclick={() => (pending = !pending)}>Toggle</button>
<NavigationProgress {pending} label="Loading" />
