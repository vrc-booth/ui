<script lang="ts">
  import TopMenu from '../lib/TopMenu.svelte';

  let open = $state(false);
</script>

<TopMenu
  bind:open
  brandHref="/"
  brandLabel="VRC-BOOTH"
  navLabel="Menu"
  items={[
    { key: 'home', label: 'Home', href: '/', current: false },
    { key: 'products', label: 'Products', href: '/products', current: true },
  ]}
>
  {#snippet tools()}
    <button type="button">Tools</button>
  {/snippet}
  {#snippet mobileUser()}
    <span>User row</span>
  {/snippet}
  {#snippet mobileFooter()}
    <span>Footer row</span>
  {/snippet}
</TopMenu>
<button type="button" onclick={() => (open = false)}>Navigate</button>
