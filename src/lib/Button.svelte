<script lang="ts">
  import { IconLoader2 } from '@tabler/icons-svelte';
  import type { ButtonProps, ButtonVariant, ControlSurface } from './types.js';

  let {
    variant = 'secondary',
    size = 'default',
    surface = 'page',
    pending = false,
    disabled = false,
    type = 'button',
    class: className = '',
    children,
    ...rest
  }: ButtonProps = $props();

  const surfaces: Record<
    ControlSurface,
    { fill: string; fillPadding: string; fillHover: string; bareHover: string }
  > = {
    page: {
      fill: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300',
      fillPadding: 'px-3 py-2',
      fillHover: 'hover:bg-neutral-200 dark:hover:bg-neutral-800',
      bareHover: 'hover:bg-neutral-100 dark:hover:bg-neutral-900',
    },
    raised: {
      fill: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200',
      fillPadding: 'px-4',
      fillHover: 'hover:bg-neutral-200 dark:hover:bg-neutral-700',
      bareHover: 'hover:bg-neutral-100 dark:hover:bg-neutral-800',
    },
    card: {
      fill: 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200',
      fillPadding: 'px-4',
      fillHover: 'hover:bg-neutral-300 dark:hover:bg-neutral-700',
      bareHover: 'hover:bg-neutral-200 dark:hover:bg-neutral-800',
    },
  };

  const on = $derived(surfaces[surface]);

  const look: Record<ButtonVariant, string> = $derived({
    primary: 'bg-(--color-brand) font-semibold text-white',
    secondary: `${on.fill} aria-[current=true]:bg-(--color-brand) aria-[current=true]:text-white aria-[pressed=true]:bg-(--color-brand) aria-[pressed=true]:text-white`,
    outline: 'border border-neutral-200 dark:border-neutral-700',
    text: 'font-medium',
    link: 'font-medium text-neutral-600 dark:text-neutral-400',
    icon: 'min-w-11 text-neutral-500 dark:text-neutral-400',
    danger: 'bg-red-600 text-white',
    'danger-outline':
      'border border-red-200 text-red-600 dark:border-red-900/60 dark:text-red-400',
  });

  const padding: Record<ButtonVariant, string> = $derived({
    primary: 'px-4 py-2',
    secondary: on.fillPadding,
    outline: 'px-4 md:min-h-9',
    text: 'px-3 py-1.5',
    link: 'md:min-h-9',
    icon: 'p-2.5',
    danger: 'px-4',
    'danger-outline': 'px-4 py-2',
  });

  const hover: Record<ButtonVariant, string> = $derived({
    primary: 'hover:bg-(--color-brand-deep)',
    secondary: `${on.fillHover} aria-[current=true]:hover:bg-(--color-brand) aria-[pressed=true]:hover:bg-(--color-brand-deep)`,
    outline: 'hover:bg-neutral-100 dark:hover:bg-neutral-800',
    text: 'hover:bg-neutral-100 dark:hover:bg-neutral-800',
    link: 'hover:text-neutral-900 hover:underline dark:hover:text-white',
    icon: `${on.bareHover} hover:text-(--color-brand) dark:hover:text-(--color-brand-light)`,
    danger: 'hover:bg-red-700',
    'danger-outline': 'hover:bg-red-50 dark:hover:bg-red-950/40',
  });

  const sizes = {
    wide: 'px-5 py-2.5 text-sm',
    small: 'px-3 py-1.5 text-xs md:min-h-8',
  };

  const isLink = $derived(rest.href !== undefined);
  const busy = $derived(!isLink && pending);
  const blocked = $derived(!isLink && (disabled || pending));
  const inert = $derived(
    blocked ||
      rest['aria-disabled'] === true ||
      rest['aria-disabled'] === 'true',
  );

  const classes = $derived(
    [
      'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-brand) dark:focus-visible:outline-(--color-brand-light)',
      look[variant],
      size === 'default' ? `${padding[variant]} text-sm` : sizes[size],
      inert ? '' : hover[variant],
      busy ? 'cursor-wait' : inert ? 'opacity-50' : '',
      className,
    ].join(' '),
  );
</script>

{#if isLink}
  <a {...rest} class={classes}>
    {@render children()}
  </a>
{:else}
  <button {...rest} {type} class={classes} disabled={blocked} aria-busy={busy}>
    {#if busy}<IconLoader2
        aria-hidden="true"
        class="size-4 shrink-0 animate-spin"
      />{/if}
    {@render children()}
  </button>
{/if}
