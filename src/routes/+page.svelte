<script lang="ts">
  import { BitsConfig } from 'bits-ui';
  import { toast } from 'svelte-sonner';
  import { Toaster, type ToasterPosition } from '../lib/index.js';
  import AlertDemo from './AlertDemo.svelte';
  import BlockDemo from './BlockDemo.svelte';
  import ButtonDemo from './ButtonDemo.svelte';
  import CarouselDemo from './CarouselDemo.svelte';
  import ChipBadgeDemo from './ChipBadgeDemo.svelte';
  import DialogDemo from './DialogDemo.svelte';
  import EmptyStateDemo from './EmptyStateDemo.svelte';
  import ExtensionDemo from './ExtensionDemo.svelte';
  import FormDemo from './FormDemo.svelte';
  import InputDemo from './InputDemo.svelte';
  import MenuDemo from './MenuDemo.svelte';
  import PaginationDemo from './PaginationDemo.svelte';
  import ProgressBackLinkDemo from './ProgressBackLinkDemo.svelte';
  import ScoreDemo from './ScoreDemo.svelte';
  import SkeletonDemo from './SkeletonDemo.svelte';
  import TabsSwitchDemo from './TabsSwitchDemo.svelte';
  import ToastDemo from './ToastDemo.svelte';
  import TooltipDisclosureDemo from './TooltipDisclosureDemo.svelte';
  import TopMenuDemo from './TopMenuDemo.svelte';

  const colorTokens = [
    '--color-void',
    '--color-surface',
    '--color-brand',
    '--color-brand-light',
    '--color-brand-deep',
  ];

  const pairs = [
    { role: '페이지 바탕', fill: 'bg-white dark:bg-(--color-void)' },
    { role: '띄운 표면', fill: 'bg-white dark:bg-(--color-surface)' },
    { role: '브랜드 채움', fill: 'bg-(--color-brand)' },
    {
      role: '브랜드 글자',
      text: 'text-(--color-brand) dark:text-(--color-brand-light)',
    },
    {
      role: '작은 브랜드 글자',
      text: 'text-(--color-brand-deep) dark:text-(--color-brand-light)',
    },
  ];

  const typeSteps = [
    { step: '11px', classes: 'text-[0.6875rem]' },
    { step: 'xs', classes: 'text-xs' },
    { step: 'sm', classes: 'text-sm' },
    { step: 'base', classes: 'text-base' },
    { step: 'lg', classes: 'text-lg font-bold' },
    { step: 'xl', classes: 'text-xl font-bold' },
    { step: 'xl', classes: 'text-xl font-semibold' },
    { step: '2xl', classes: 'text-2xl font-bold', display: true },
    { step: '3xl', classes: 'text-3xl font-bold' },
  ];

  const modes = [
    { id: 'light', label: '라이트' },
    { id: 'dark', label: '다크' },
  ];

  const toastMessages = {
    success: '저장했습니다.',
    error: '저장하지 못했습니다.',
    info: '잠시 뒤 다시 시도하세요.',
  };

  let panels = $state<Record<string, HTMLElement>>({});
  let toastDark = $state(false);
  let toastPosition = $state<ToasterPosition>('bottom-right');

  const showToast = (
    dark: boolean,
    kind: keyof typeof toastMessages,
    position: ToasterPosition = 'bottom-right',
  ) => {
    toastDark = dark;
    toastPosition = position;
    toast[kind](toastMessages[kind]);
  };
</script>

<main class="mx-auto max-w-6xl px-5 py-6">
  <h1
    class="mb-8 text-2xl font-bold text-neutral-900"
    style="font-family: var(--font-display)"
  >
    @vrc-booth/ui
  </h1>

  <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
    {#each modes as mode (mode.id)}
      <section
        bind:this={panels[mode.id]}
        aria-labelledby="panel-{mode.id}"
        class:dark={mode.id === 'dark'}
        class="flex flex-col gap-8 rounded-xl border border-neutral-200 bg-white p-5 text-neutral-900 dark:border-neutral-800 dark:bg-(--color-void) dark:text-neutral-100"
      >
        <h2
          id="panel-{mode.id}"
          class="text-xl font-bold text-neutral-900 dark:text-white"
        >
          {mode.label}
        </h2>

        <div class="flex flex-col gap-3">
          <h3 class="text-base font-semibold">색 토큰</h3>
          <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {#each colorTokens as token (token)}
              <li class="flex items-center gap-2">
                <span
                  role="img"
                  aria-label={token}
                  class="size-8 shrink-0 rounded-lg border border-neutral-200 dark:border-neutral-700"
                  style="background-color: var({token})"
                ></span>
                <code aria-hidden="true" class="text-xs">{token}</code>
              </li>
            {/each}
          </ul>
        </div>

        <div class="flex flex-col gap-3">
          <h3 class="text-base font-semibold">다크 모드 짝</h3>
          <ul class="flex flex-col gap-3">
            {#each pairs as pair (pair.role)}
              <li class="flex items-center gap-2">
                {#if pair.fill}
                  <span
                    role="img"
                    aria-label={pair.role}
                    class="size-8 shrink-0 rounded-lg border border-neutral-200 dark:border-neutral-700 {pair.fill}"
                  ></span>
                {/if}
                <span class="flex min-w-0 flex-col">
                  <span class="text-sm {pair.text ?? ''}">{pair.role}</span>
                  <code
                    class="text-xs break-all text-neutral-500 dark:text-neutral-400"
                    >{pair.fill ?? pair.text}</code
                  >
                </span>
              </li>
            {/each}
          </ul>
        </div>

        <div class="flex flex-col gap-3">
          <h3 class="text-base font-semibold">글자 크기</h3>
          <ul class="flex flex-col gap-3">
            {#each typeSteps as type (type.classes)}
              <li class="flex items-baseline gap-3">
                <span
                  class="w-10 shrink-0 text-xs text-neutral-500 dark:text-neutral-400"
                  >{type.step}</span
                >
                <span
                  class={type.classes}
                  style={type.display
                    ? 'font-family: var(--font-display)'
                    : undefined}>{type.classes}</span
                >
              </li>
            {/each}
          </ul>
        </div>

        <BlockDemo />
        <ButtonDemo />
        <InputDemo />
        <FormDemo />
        <ChipBadgeDemo />
        <ScoreDemo />
        <AlertDemo />
        <TabsSwitchDemo />
        <CarouselDemo />
        <EmptyStateDemo />
        <SkeletonDemo />

        <BitsConfig defaultPortalTo={panels[mode.id]}>
          <DialogDemo />
          <MenuDemo />
          <PaginationDemo />
          <ToastDemo
            onToast={(kind, position) =>
              showToast(mode.id === 'dark', kind, position)}
          />
          <TopMenuDemo />
          <TooltipDisclosureDemo />
          <ProgressBackLinkDemo />
        </BitsConfig>

        <ExtensionDemo />
      </section>
    {/each}
  </div>
</main>

<Toaster dark={toastDark} position={toastPosition} />
