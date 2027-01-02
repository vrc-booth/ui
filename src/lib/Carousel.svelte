<script lang="ts">
  import { IconChevronLeft, IconChevronRight } from '@tabler/icons-svelte';
  import { on } from 'svelte/events';
  import Button from './Button.svelte';
  import type { CarouselProps } from './types.js';

  let { items, labels, children }: CarouselProps = $props();

  let selected = $state<string>();
  let content = $state<HTMLDivElement>();
  let controls = $state<HTMLDivElement>();
  const count = $derived(items.length);
  const index = $derived(
    Math.max(
      0,
      items.findIndex((item) => item.id === selected),
    ),
  );

  const move = (target: number) => {
    if (count > 1) selected = items[(target + count) % count].id;
  };

  $effect.pre(() => {
    if (count === 1 && controls?.contains(document.activeElement)) {
      const link = content?.querySelector<HTMLElement>(
        'a[href], button:enabled',
      );
      (link ?? content)?.focus({ preventScroll: true });
    }
  });

  const navigate = (event: KeyboardEvent) => {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;
    if (
      !(event.target instanceof HTMLElement) ||
      !event.target.matches('a[href], button') ||
      event.target.isContentEditable
    )
      return;
    switch (event.key) {
      case 'ArrowLeft':
        move(index - 1);
        break;
      case 'ArrowRight':
        move(index + 1);
        break;
      case 'Home':
        move(0);
        break;
      case 'End':
        move(count - 1);
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  const navigation = (node: HTMLElement) => {
    if (count > 1) return on(node, 'keydown', navigate);
  };

  const swipe = (node: HTMLElement) => {
    if (count < 2) return;
    let start: PointerEvent | undefined;
    let swiped = false;
    const stopDown = on(node, 'pointerdown', (event) => {
      swiped = false;
      start =
        event.isPrimary && event.pointerType !== 'mouse' ? event : undefined;
    });
    const stopCancel = on(node, 'pointercancel', () => {
      start = undefined;
    });
    const stopUp = on(node, 'pointerup', (event) => {
      if (!start || event.pointerId !== start.pointerId) return;
      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      start = undefined;
      if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
      swiped = true;
      move(index + (dx < 0 ? 1 : -1));
    });
    const stopClick = on(
      node,
      'click',
      (event) => {
        if (!swiped || !event.detail) return;
        swiped = false;
        event.preventDefault();
        event.stopPropagation();
      },
      { capture: true },
    );
    return () => {
      stopDown();
      stopCancel();
      stopUp();
      stopClick();
    };
  };
</script>

{#if count > 0}
  <section aria-label={labels.region} {@attach navigation}>
    <div
      bind:this={content}
      tabindex="-1"
      {@attach swipe}
      class={count > 1 ? 'touch-pan-y touch-pinch-zoom' : undefined}
      aria-live={count > 1 ? 'polite' : undefined}
      aria-atomic={count > 1 ? 'true' : undefined}
    >
      {#if count > 1}
        <span class="sr-only">{labels.position(index + 1, count)}</span>
      {/if}
      {@render children(index)}
    </div>
    {#if count > 1}
      <div
        bind:this={controls}
        class="mt-1 flex items-center justify-end gap-1"
      >
        <Button
          variant="icon"
          aria-label={labels.previous}
          onclick={() => move(index - 1)}
        >
          <IconChevronLeft class="size-5" aria-hidden="true" />
        </Button>
        <span
          aria-hidden="true"
          class="min-w-12 text-center text-sm text-neutral-600 tabular-nums dark:text-neutral-400"
        >
          {index + 1} / {count}
        </span>
        <Button
          variant="icon"
          aria-label={labels.next}
          onclick={() => move(index + 1)}
        >
          <IconChevronRight class="size-5" aria-hidden="true" />
        </Button>
      </div>
    {/if}
  </section>
{/if}
