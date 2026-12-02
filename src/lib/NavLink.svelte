<script lang="ts">
  import type { NavLinkProps } from './types.js';

  let {
    href,
    current = false,
    surface = 'page',
    class: className = '',
    children,
    ...rest
  }: NavLinkProps = $props();

  const surfaces = {
    page: 'hover:bg-neutral-100 dark:hover:bg-neutral-900',
    raised: 'hover:bg-neutral-100 dark:hover:bg-neutral-800',
    card: 'hover:bg-neutral-200 dark:hover:bg-neutral-800 aria-[current=page]:bg-white dark:aria-[current=page]:bg-neutral-800',
  };
</script>

<a
  {...rest}
  {href}
  aria-current={current ? 'page' : undefined}
  class="flex min-h-11 items-center rounded-xl px-3 py-2.5 text-sm font-medium text-neutral-700 transition-colors aria-[current=page]:font-semibold aria-[current=page]:text-(--color-brand) dark:text-neutral-300 dark:aria-[current=page]:text-(--color-brand-light) {surfaces[
    surface
  ]} {className}"
>
  {@render children()}
</a>
