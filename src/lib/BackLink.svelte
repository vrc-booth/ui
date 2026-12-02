<script lang="ts">
  import { IconChevronLeft } from '@tabler/icons-svelte';
  import type { BackLinkProps } from './types.js';

  let { href, label, class: className = '' }: BackLinkProps = $props();
</script>

<a
  {href}
  class="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-neutral-500 transition-colors hover:text-(--color-brand) dark:text-neutral-400 dark:hover:text-(--color-brand-light) {className}"
>
  <IconChevronLeft class="size-4" />
  {label}
</a>
