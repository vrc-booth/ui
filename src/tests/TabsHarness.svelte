<script lang="ts">
  import Tabs from '../lib/Tabs.svelte';

  let current = $state('products');
</script>

<Tabs
  {current}
  items={[
    {
      key: 'products',
      label: 'Products',
      onselect: () => (current = 'products'),
    },
    { key: 'shops', label: 'Shops', onselect: () => (current = 'shops') },
  ]}
/>
