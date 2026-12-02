<script lang="ts">
  import type { TextareaProps } from './types.js';

  let {
    variant,
    surface = 'page',
    value = $bindable(),
    ref = $bindable(),
    class: className = '',
    ...rest
  }: TextareaProps = $props();

  const looks = {
    form: 'px-4 py-2.5',
    outline: 'p-2 text-sm',
  };

  const surfaces = {
    page: 'bg-white dark:bg-neutral-900',
    raised: 'bg-white dark:bg-neutral-950',
    card: 'bg-white dark:bg-neutral-900',
  };
</script>

<textarea
  {...rest}
  bind:this={ref}
  bind:value
  class="rounded-lg border border-neutral-200 text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-(--color-brand) focus:outline-2 focus:-outline-offset-1 focus:outline-(--color-brand) dark:border-neutral-700 dark:text-neutral-100 dark:focus:border-(--color-brand-light) dark:focus:outline-(--color-brand-light) {looks[
    variant
  ]} {variant === 'form' ? surfaces[surface] : surfaces.page} {className}"
></textarea>
