<script lang="ts">
  import { IconMenu2, IconX } from '@tabler/icons-svelte';
  import Disclosure from './Disclosure.svelte';
  import NavLink from './NavLink.svelte';
  import type { TopMenuProps } from './types.js';

  let {
    open = $bindable(false),
    brandHref,
    brandLabel,
    brandIcon,
    navLabel,
    items,
    tools,
    mobileUser,
    mobileFooter,
  }: TopMenuProps = $props();
</script>

<header
  class="sticky top-0 z-40 bg-white/90 backdrop-blur-md dark:bg-neutral-950/90"
>
  <div
    class="relative mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5"
  >
    <a
      href={brandHref}
      class="flex min-h-11 min-w-0 items-center gap-2 rounded-full py-1.5 pr-3 pl-1.5 transition-opacity hover:opacity-80"
    >
      {#if brandIcon}
        <img src={brandIcon} alt="" class="size-8 rounded-full" />
      {/if}
      <span
        class="truncate text-lg font-bold tracking-wide text-neutral-900 dark:text-white"
        style="font-family: var(--font-display)">{brandLabel}</span
      >
    </a>

    <nav
      aria-label={navLabel}
      class="hidden shrink-0 items-center gap-1 rounded-xl bg-neutral-100 p-1 md:flex dark:bg-neutral-900"
    >
      {#each items as item (item.key)}
        <a
          href={item.href}
          aria-current={item.current ? 'page' : undefined}
          class="rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap text-neutral-600 transition-colors hover:text-neutral-900 aria-[current=page]:bg-white aria-[current=page]:font-semibold aria-[current=page]:text-(--color-brand) dark:text-neutral-400 dark:hover:text-white dark:aria-[current=page]:bg-neutral-800 dark:aria-[current=page]:text-(--color-brand-light)"
          >{item.label}</a
        >
      {/each}
    </nav>

    <div class="hidden shrink-0 items-center gap-1 md:flex">
      {@render tools()}
    </div>

    <div class="md:hidden">
      <Disclosure
        bind:open
        triggerLabel={navLabel}
        contentClass="absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto rounded-b-xl border-t border-b border-neutral-200 bg-white px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900"
      >
        {#snippet trigger({ open })}
          {#if open}
            <IconX class="size-5" />
          {:else}
            <IconMenu2 class="size-5" />
          {/if}
        {/snippet}

        <nav aria-label={navLabel} class="-mx-1 flex flex-col gap-1">
          {#each items as item (item.key)}
            <NavLink href={item.href} current={item.current} surface="raised"
              >{item.label}</NavLink
            >
          {/each}
        </nav>

        <div
          class="mt-2 rounded-xl bg-neutral-50 px-3 py-2 dark:bg-neutral-900/60"
        >
          {@render mobileUser()}
        </div>

        <div
          class="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl bg-neutral-50 px-3 py-2 dark:bg-neutral-900/60"
        >
          {@render mobileFooter()}
        </div>
      </Disclosure>
    </div>
  </div>
</header>
