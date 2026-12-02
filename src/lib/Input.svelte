<script lang="ts">
  import type { InputProps } from './types.js';

  let {
    variant,
    surface = 'page',
    value = $bindable(),
    ref = $bindable(),
    class: className = '',
    ...rest
  }: InputProps = $props();

  const looks = {
    search: 'px-3 py-2 text-sm md:py-1.5',
    form: 'px-4 py-2.5',
    'outline-small': 'px-2.5 py-1.5 text-sm',
  };

  const surfaces = {
    page: 'bg-white dark:bg-neutral-900',
    raised: 'bg-white dark:bg-neutral-950',
    card: 'bg-white dark:bg-neutral-900',
  };
</script>

<input
  {...rest}
  bind:this={ref}
  bind:value
  class="min-h-11 rounded-lg border border-neutral-200 text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-(--color-brand) focus:outline-2 focus:-outline-offset-1 focus:outline-(--color-brand) dark:border-neutral-700 dark:text-neutral-100 dark:focus:border-(--color-brand-light) dark:focus:outline-(--color-brand-light) {looks[
    variant
  ]} {variant === 'form' ? surfaces[surface] : surfaces.page} {className}"
/>
