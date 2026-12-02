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
    search:
      'bg-neutral-100 px-3 py-2 text-sm placeholder:text-neutral-400 dark:bg-neutral-900',
    form: 'px-4 py-2.5 placeholder:text-neutral-400',
    'outline-small':
      'border border-neutral-200 bg-white px-2 py-1.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-(--color-brand) dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100',
  };

  const formSurfaces = {
    page: 'bg-neutral-100 dark:bg-neutral-900',
    raised: 'bg-neutral-100 dark:bg-neutral-800',
    card: 'border border-neutral-200 bg-white dark:border-transparent dark:bg-neutral-800',
  };
</script>

<input
  {...rest}
  bind:this={ref}
  bind:value
  class="min-h-11 rounded-lg {looks[variant]} {variant === 'form'
    ? formSurfaces[surface]
    : ''} {className}"
/>
