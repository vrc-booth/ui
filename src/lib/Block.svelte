<script lang="ts">
  import type { BlockProps } from './types.js';

  let {
    variant,
    tone = 'default',
    pressable = false,
    padding,
    as,
    class: className = '',
    children,
    ...rest
  }: BlockProps = $props();

  const looks = {
    card: 'rounded-2xl bg-neutral-50 dark:bg-neutral-900/60',
    'card-pressable':
      'rounded-2xl bg-neutral-50 transition-colors hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800',
    tile: 'rounded-xl bg-neutral-100 dark:bg-neutral-900',
    'tile-pressable':
      'rounded-xl bg-neutral-100 transition-colors hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800',
    notice: 'rounded-xl bg-neutral-50 dark:bg-neutral-900/60',
    outline: 'rounded-xl border border-neutral-200 dark:border-neutral-800',
  };

  const defaultPaddings = {
    card: 'p-4',
    'card-pressable': '',
    tile: 'p-4',
    'tile-pressable': 'p-4',
    notice: 'px-4 py-3',
    outline: 'p-5',
  };

  const paddings = { none: '', sm: 'p-2', md: 'p-4', lg: 'p-5' };

  const shapes = {
    card: 'rounded-2xl',
    tile: 'rounded-xl',
    notice: 'rounded-xl',
    outline: 'rounded-xl',
  };

  const dangerBorder = 'border border-red-200 dark:border-red-900/60';
  const brandSurface =
    'border border-(--color-brand)/40 bg-(--color-brand)/5 dark:border-(--color-brand-light)/40 dark:bg-(--color-brand-light)/10';
  const brandHover =
    'transition-colors hover:bg-(--color-brand)/10 dark:hover:bg-(--color-brand-light)/15';

  const key = $derived(
    pressable && (variant === 'card' || variant === 'tile')
      ? (`${variant}-pressable` as const)
      : variant,
  );
  const look = $derived.by(() => {
    if (tone === 'brand')
      return `${shapes[variant]} ${brandSurface} ${pressable ? brandHover : ''}`;
    if (tone === 'danger')
      return variant === 'outline'
        ? `${shapes.outline} ${dangerBorder}`
        : `${looks[key]} ${dangerBorder}`;
    return looks[key];
  });
  const tag = $derived(as ?? (rest.href === undefined ? 'div' : 'a'));
</script>

<svelte:element
  this={tag}
  {...rest}
  class="{look} {padding === undefined
    ? defaultPaddings[key]
    : paddings[padding]} {className}"
>
  {@render children()}
</svelte:element>
