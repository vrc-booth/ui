<script lang="ts">
  import { Block } from '../lib/index.js';
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">블록</h3>
  <div class="grid gap-3 sm:grid-cols-2">
    <Block variant="card" as="section" aria-label="카드">카드</Block>
    <Block variant="card" padding="lg">설정 카드(p-5)</Block>
    <Block variant="card" pressable href="#blocks" class="block p-4"
      >누르는 카드</Block
    >
    <Block variant="tile">채운 타일</Block>
    <Block variant="tile" pressable href="#blocks" class="block"
      >누르는 채운 타일</Block
    >
    <Block variant="notice" class="text-xs">안내 띠</Block>
    <Block variant="outline">테두리 상자</Block>
    <Block variant="card" padding="sm">카드(p-2)</Block>
    <Block variant="card" padding="md">카드(p-4)</Block>
    <Block variant="card" tone="brand">브랜드 톤 카드</Block>
    <Block
      variant="card"
      tone="brand"
      pressable
      href="#blocks"
      class="block p-4">누르는 브랜드 톤 카드</Block
    >
    <Block variant="outline" tone="danger" padding="md">위험 구역</Block>
    <Block variant="card" tone="danger">위험 톤 카드</Block>
  </div>
</div>
