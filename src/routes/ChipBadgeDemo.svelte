<script lang="ts">
  import { Badge, Chip } from '../lib/index.js';

  const filters = ['아바타', '의상', '액세서리'];
  let selected = $state<string[]>(['의상']);

  const toggle = (name: string) => {
    selected = selected.includes(name)
      ? selected.filter((item) => item !== name)
      : [...selected, name];
  };
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">칩과 배지</h3>
  <div class="flex flex-wrap items-center gap-1.5">
    {#each filters as name (name)}
      <Chip
        variant="filter"
        type="button"
        aria-pressed={selected.includes(name)}
        onclick={() => toggle(name)}>{name}</Chip
      >
    {/each}
  </div>
  <div class="flex flex-wrap items-center gap-1.5">
    <Chip variant="active" type="button" aria-label="조건 지우기: 무료"
      >무료</Chip
    >
    <Chip variant="tag" href="#chips">태그 칩</Chip>
    <Chip variant="subject" href="#chips">대상 칩</Chip>
  </div>
  <div class="flex flex-wrap items-center gap-1.5">
    <Badge variant="count">128</Badge>
    <Badge variant="info">정보 배지</Badge>
    <Badge variant="status" tone="red">성인</Badge>
    <Badge variant="status" tone="amber">판매 종료 임박</Badge>
    <Badge variant="sale">-30%</Badge>
    <Badge variant="lang">ko</Badge>
    <span class="relative inline-flex size-6 items-center justify-center">
      <span class="text-xs">알림</span>
      <Badge variant="dot" class="absolute -top-0.5 -right-0.5" />
    </span>
  </div>
</div>
