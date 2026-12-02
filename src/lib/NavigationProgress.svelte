<script lang="ts">
  import type { NavigationProgressProps } from './types.js';

  const DELAY_MS = 150;

  let { pending, label }: NavigationProgressProps = $props();

  let showProgress = $state(false);

  $effect(() => {
    showProgress = false;
    if (!pending) return;

    const timeout = setTimeout(() => {
      showProgress = true;
    }, DELAY_MS);
    return () => clearTimeout(timeout);
  });
</script>

{#if pending && showProgress}
  <div
    class="pointer-events-none fixed top-0 right-0 left-0 z-[100] h-0.5 overflow-hidden"
    role="progressbar"
    aria-busy={pending}
    aria-label={label}
    aria-valuetext={label}
  >
    <span class="sr-only">{label}</span>
    <div
      class="progress-bar h-full w-1/3 rounded-full bg-(--color-brand)"
    ></div>
  </div>
{/if}

<style>
  .progress-bar {
    animation: navigation-progress 1.2s ease-in-out infinite;
  }

  @keyframes navigation-progress {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(400%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .progress-bar {
      animation: none;
    }
  }
</style>
