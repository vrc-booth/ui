<script lang="ts">
  import { IconLoader2 } from '@tabler/icons-svelte';
  import { Dialog } from '../lib/index.js';

  const secondary =
    'min-h-11 rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-200 md:min-h-9 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800';

  let items = $state(['첫째 항목', '둘째 항목', '셋째 항목']);
  let rows = $state<Record<string, HTMLButtonElement>>({});
  let heading = $state<HTMLElement | null>(null);
  let deleting = $state<string | null>(null);
  let pending = $state<string | null>(null);
  let confirmOpen = $state(false);
  let wideOpen = $state(false);
  let focusTarget = $state<HTMLElement | null>(null);

  const nextFocus = (name: string) => {
    const index = items.indexOf(name);
    const neighbour = items[index + 1] ?? items[index - 1];
    return neighbour ? rows[neighbour] : heading;
  };

  const ask = (name: string) => {
    deleting = name;
    focusTarget = null;
    confirmOpen = true;
  };

  const confirm = () => {
    const name = deleting;
    if (!name) return;
    pending = name;
    setTimeout(() => {
      const opener = rows[name];
      const target = nextFocus(name);
      const focusWasOnOpener = document.activeElement === opener;
      items = items.filter((item) => item !== name);
      pending = null;
      if (confirmOpen && deleting === name) {
        focusTarget = target;
        confirmOpen = false;
      } else if (focusWasOnOpener) {
        target?.focus();
      }
    }, 1500);
  };
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">대화상자</h3>
  <h4
    bind:this={heading}
    tabindex="-1"
    class="text-sm font-semibold text-neutral-700 dark:text-neutral-300"
  >
    삭제 확인
  </h4>
  <ul class="flex flex-col gap-2">
    {#each items as item (item)}
      <li class="flex items-center justify-between gap-2 text-sm">
        <span>{item}</span>
        <button
          bind:this={rows[item]}
          type="button"
          aria-label="{item} 삭제"
          class={secondary}
          onclick={() => ask(item)}
        >
          삭제
        </button>
      </li>
    {:else}
      <li class="text-sm text-neutral-500 dark:text-neutral-400">
        항목이 없습니다
      </li>
    {/each}
  </ul>

  <Dialog bind:open={confirmOpen} focusAfterClose={focusTarget}>
    {#snippet title()}{deleting} 삭제{/snippet}
    <p class="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
      삭제하면 되돌릴 수 없습니다.
    </p>
    <div class="mt-4 flex justify-end gap-2">
      <button
        type="button"
        onclick={() => (confirmOpen = false)}
        class="min-h-11 rounded-lg bg-neutral-100 px-4 text-sm text-neutral-700 transition-colors hover:bg-neutral-200 md:min-h-9 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
      >
        취소
      </button>
      <button
        type="button"
        onclick={confirm}
        disabled={pending !== null}
        aria-busy={pending === deleting}
        class="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-red-600 px-4 text-sm text-white transition-colors hover:bg-red-700 disabled:opacity-50 disabled:hover:bg-red-600 aria-busy:cursor-wait md:min-h-9"
      >
        {#if pending === deleting}
          <IconLoader2 class="size-4 animate-spin" />
        {/if}
        삭제
      </button>
    </div>
  </Dialog>

  <div>
    <Dialog bind:open={wideOpen} variant="wide">
      {#snippet trigger()}
        <span class="inline-flex {secondary} items-center">넓은 대화상자</span>
      {/snippet}
      {#snippet title()}넓은 대화상자{/snippet}
      <p class="mt-3 min-h-0 grow overflow-y-auto text-sm">
        모바일 필터 패널처럼 내용이 길면 이 변형을 쓴다.
      </p>
      <button
        type="button"
        onclick={() => (wideOpen = false)}
        class="mt-4 w-full shrink-0 rounded-lg bg-(--color-brand) px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-(--color-brand-deep)"
      >
        닫기
      </button>
    </Dialog>
  </div>
</div>
