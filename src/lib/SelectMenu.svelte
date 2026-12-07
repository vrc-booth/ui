<script lang="ts">
  import { DropdownMenu } from 'bits-ui';
  import { IconCheck, IconChevronDown } from '@tabler/icons-svelte';
  import Menu from './Menu.svelte';
  import type { SelectMenuProps } from './types.js';

  let {
    options,
    value,
    onSelect,
    ariaLabel,
    surface = 'page',
    triggerClass = '',
    disabled = false,
    placeholder,
  }: SelectMenuProps = $props();

  const surfaces = {
    page: 'bg-white dark:bg-neutral-900 dark:disabled:bg-neutral-900 dark:disabled:hover:bg-neutral-900',
    raised:
      'bg-white dark:bg-neutral-950 dark:disabled:bg-neutral-950 dark:disabled:hover:bg-neutral-950',
    card: 'bg-white dark:bg-neutral-900 dark:disabled:bg-neutral-900 dark:disabled:hover:bg-neutral-900',
  };

  let open = $state(false);
  const current = $derived(options.find((opt) => opt.value === value));

  $effect(() => {
    if (disabled) open = false;
  });
</script>

<Menu bind:open align="start" contentClass="p-1 min-w-[10rem]">
  {#snippet trigger({ props })}
    <button
      {...props}
      type="button"
      {disabled}
      aria-label={ariaLabel}
      class="flex min-h-11 items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-900 transition-colors hover:bg-neutral-50 focus-visible:border-(--color-brand) focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-(--color-brand) disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-400 disabled:hover:bg-neutral-50 md:min-h-9 md:py-1.5 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:border-(--color-brand-light) dark:focus-visible:outline-(--color-brand-light) dark:disabled:text-neutral-600 {surfaces[
        surface
      ]} {triggerClass}"
    >
      <span class="truncate"
        >{disabled
          ? (placeholder ?? current?.label ?? '')
          : (current?.label ?? placeholder ?? '')}</span
      >
      <IconChevronDown class="size-3.5 shrink-0 opacity-60" />
    </button>
  {/snippet}

  {#each options as opt (opt.value)}
    <DropdownMenu.Item
      onSelect={() => {
        onSelect(opt.value);
        open = false;
      }}
    >
      {#snippet child({ props })}
        <button
          {...props}
          type="button"
          class="flex min-h-11 w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm text-neutral-700 transition-colors hover:bg-neutral-100 aria-[current=true]:font-semibold aria-[current=true]:text-(--color-brand) md:min-h-0 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:aria-[current=true]:text-(--color-brand-light)"
          aria-current={opt.value === value ? 'true' : undefined}
        >
          <span
            class="flex size-4 shrink-0 items-center justify-center text-(--color-brand) dark:text-(--color-brand-light)"
            >{#if opt.value === value}<IconCheck class="size-4" />{/if}</span
          >
          {opt.label}
        </button>
      {/snippet}
    </DropdownMenu.Item>
  {/each}
</Menu>
