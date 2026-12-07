<script lang="ts">
  import {
    IconChevronLeftPipe,
    IconChevronLeft,
    IconChevronRight,
    IconChevronRightPipe,
  } from '@tabler/icons-svelte';
  import type { PaginationProps } from './types.js';

  let {
    page,
    maxPage,
    labels,
    pendingPage,
    disabled = false,
    variant = 'default',
    onNavigate,
  }: PaginationProps = $props();

  const currentPage = $derived(pendingPage ?? page);
  const pages = $derived.by(() => {
    const anchor = Math.max(1, Math.min(currentPage, maxPage));
    const min = Math.max(anchor - 3, 1);
    const max = Math.min(anchor + 3, maxPage);
    return Array.from({ length: max - min + 1 }, (_, i) => min + i);
  });

  const goto = (target: number) => {
    if (disabled) return;
    const clamped = Math.min(Math.max(target, 1), maxPage);
    if (clamped === currentPage) return;
    onNavigate(clamped);
  };

  const iconButton =
    'flex size-11 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-(--color-brand) disabled:pointer-events-none disabled:opacity-50 dark:text-neutral-400 dark:hover:bg-neutral-900';
</script>

{#snippet previousButton()}
  <button
    type="button"
    aria-label={labels.previous}
    disabled={disabled || currentPage <= 1}
    onclick={() => goto(currentPage - 1)}
    class={iconButton}
  >
    <IconChevronLeft class="size-4" />
  </button>
{/snippet}

{#snippet nextButton()}
  <button
    type="button"
    aria-label={labels.next}
    disabled={disabled || currentPage >= maxPage}
    onclick={() => goto(currentPage + 1)}
    class={iconButton}
  >
    <IconChevronRight class="size-4" />
  </button>
{/snippet}

{#if maxPage > 1 && variant === 'compact'}
  <nav
    aria-label={labels.navigation}
    aria-busy={pendingPage !== undefined}
    class="mt-3 flex items-center justify-between gap-2 text-sm"
  >
    {@render previousButton()}
    <span class="text-neutral-600 tabular-nums dark:text-neutral-400"
      >{currentPage} / {maxPage}</span
    >
    {@render nextButton()}
  </nav>
{:else if maxPage > 1}
  <nav
    aria-label={labels.navigation}
    aria-busy={pendingPage !== undefined}
    class="mt-6 flex items-center justify-between gap-2 pt-3 text-sm"
  >
    <div class="flex shrink-0 gap-1">
      <button
        type="button"
        aria-label={labels.first}
        disabled={disabled || currentPage <= 1}
        onclick={() => goto(1)}
        class={iconButton}
      >
        <IconChevronLeftPipe class="size-4" />
      </button>
      {@render previousButton()}
    </div>

    <div class="flex text-neutral-600 sm:hidden dark:text-neutral-400">
      <span>{currentPage} / {maxPage}</span>
    </div>

    <div class="hidden shrink-0 grow items-center justify-center gap-1 sm:flex">
      {#if pages[0] !== 1}
        <span class="px-1 text-neutral-400 select-none dark:text-neutral-600"
          >…</span
        >
      {/if}
      {#each pages as p (p)}
        <button
          type="button"
          aria-current={p === currentPage ? 'page' : undefined}
          disabled={disabled || p === currentPage}
          onclick={() => goto(p)}
          class="min-w-9 rounded-lg px-2 py-1 text-center text-neutral-700 transition-colors hover:bg-neutral-100 disabled:pointer-events-none aria-[current=page]:bg-(--color-brand) aria-[current=page]:font-bold aria-[current=page]:text-white aria-[current=page]:hover:bg-(--color-brand) dark:text-neutral-300 dark:hover:bg-neutral-900"
        >
          {p}
        </button>
      {/each}
      {#if pages[pages.length - 1] !== maxPage}
        <span class="px-1 text-neutral-400 select-none dark:text-neutral-600"
          >…</span
        >
      {/if}
    </div>

    <div class="flex shrink-0 gap-1">
      {@render nextButton()}
      <button
        type="button"
        aria-label={labels.last}
        disabled={disabled || currentPage >= maxPage}
        onclick={() => goto(maxPage)}
        class={iconButton}
      >
        <IconChevronRightPipe class="size-4" />
      </button>
    </div>
  </nav>
{/if}
