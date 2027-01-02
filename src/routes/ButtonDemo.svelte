<script lang="ts">
  import { IconPlus, IconX } from '@tabler/icons-svelte';
  import { Block, Button } from '../lib/index.js';
  import type { ButtonVariant } from '../lib/types.js';

  const variants: { variant: ButtonVariant; label: string }[] = [
    { variant: 'primary', label: '1차' },
    { variant: 'secondary', label: '2차' },
    { variant: 'outline', label: '중립 바깥선' },
    { variant: 'text', label: '글자' },
    { variant: 'danger', label: '위험 채움' },
    { variant: 'danger-outline', label: '위험 바깥선' },
  ];

  let pending = $state<string | undefined>(undefined);
  let pressed = $state(false);

  const run = (key: string) => {
    pending = key;
    setTimeout(() => (pending = undefined), 1500);
  };
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">버튼</h3>
  <ul class="flex flex-col gap-3">
    {#each variants as { variant, label } (variant)}
      <li class="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Button
          type="button"
          {variant}
          pending={pending === variant}
          onclick={() => run(variant)}>{label}</Button
        >
        <Button type="button" {variant} disabled>{label} 비활성</Button>
      </li>
    {/each}
  </ul>
  <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
    <Button type="button" variant="primary" size="wide">넓은 1차</Button>
    <Button variant="primary" href="#buttons">링크 1차</Button>
    <Button variant="link" href="#buttons">글자 링크</Button>
    <Button type="button" size="small">작은 다시 시도</Button>
  </div>
  <section aria-label="작은 버튼" class="flex flex-wrap items-center gap-2">
    {#each variants as { variant, label } (variant)}
      <Button type="button" {variant} size="small">작은 {label}</Button>
    {/each}
  </section>
  <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
    <Button
      type="button"
      aria-pressed={pressed}
      onclick={() => (pressed = !pressed)}
    >
      <IconPlus class="size-4" />
      선택 {pressed ? '켜짐' : '꺼짐'}
    </Button>
    <Button type="button" aria-pressed="true" disabled
      >선택한 채로 비활성</Button
    >
    <Button type="button" aria-pressed="true" pending
      >선택한 채로 진행 중</Button
    >
  </div>
  <div
    class="flex flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center dark:border-neutral-800 dark:bg-neutral-900"
  >
    <Button type="button" surface="raised">2차(띄운 표면 위)</Button>
    <Button
      type="button"
      variant="icon"
      surface="raised"
      aria-label="띄운 표면 위 아이콘"
    >
      <IconX class="size-5" />
    </Button>
  </div>
  <Block variant="card" class="flex flex-col gap-2 sm:flex-row sm:items-center">
    <Button type="button" surface="card">2차(카드 안)</Button>
    <Button type="button" surface="card" disabled>2차(카드 안) 비활성</Button>
  </Block>
  <div class="flex items-center gap-2">
    <Button type="button" variant="icon" aria-label="페이지 위 아이콘">
      <IconX class="size-5" />
    </Button>
    <Block variant="notice" class="flex grow items-center justify-between">
      <span class="text-xs text-neutral-600 dark:text-neutral-400">안내 띠</span
      >
      <Button
        type="button"
        variant="icon"
        surface="card"
        aria-label="안내 띠 닫기"
      >
        <IconX class="size-5" />
      </Button>
    </Block>
  </div>
</div>
