<script lang="ts">
  import type { ToasterPosition } from '../lib/index.js';

  type Props = {
    onToast: (
      kind: 'success' | 'error' | 'info',
      position?: ToasterPosition,
    ) => void;
  };

  let { onToast }: Props = $props();

  const kinds = [
    { kind: 'success', label: '성공 알림' },
    { kind: 'error', label: '실패 알림' },
    { kind: 'info', label: '안내 알림' },
  ] as const;
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">알림</h3>
  <div class="flex flex-wrap gap-2">
    {#each kinds as { kind, label } (kind)}
      <button
        type="button"
        onclick={() => onToast(kind)}
        class="min-h-11 rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-200 md:min-h-9 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
      >
        {label}
      </button>
    {/each}
    <button
      type="button"
      onclick={() => onToast('info', 'top-center')}
      class="min-h-11 rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-200 md:min-h-9 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
    >
      위 가운데 알림
    </button>
  </div>
</div>
