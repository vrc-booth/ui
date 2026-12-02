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
    form: 'px-4 py-2.5 placeholder:text-neutral-400',
    outline:
      'border border-neutral-200 bg-white p-2 text-sm placeholder:text-neutral-400 dark:border-neutral-700 dark:bg-neutral-900',
  };

  const formSurfaces = {
    page: 'bg-neutral-100 dark:bg-neutral-900',
    raised: 'bg-neutral-100 dark:bg-neutral-800',
    card: 'border border-neutral-200 bg-white dark:border-transparent dark:bg-neutral-800',
  };
</script>

<textarea
  {...rest}
  bind:this={ref}
  bind:value
  class="rounded-lg {looks[variant]} {variant === 'form'
    ? formSurfaces[surface]
    : ''} {className}"></textarea>
