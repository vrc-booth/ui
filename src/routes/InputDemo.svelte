<script lang="ts">
  import { Block, Input, Textarea } from '../lib/index.js';

  let query = $state('');
  let note = $state('');
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">입력</h3>
  <Input
    variant="search"
    type="search"
    bind:value={query}
    placeholder="검색 입력"
    aria-label="검색 입력"
  />
  <label class="flex flex-col gap-1 text-sm">
    폼 입력(페이지 위)
    <Input variant="form" placeholder="사용자 이름" />
  </label>
  <div
    class="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
  >
    <label class="flex flex-col gap-1 text-sm">
      폼 입력(띄운 표면 위)
      <Input variant="form" surface="raised" placeholder="컬렉션 이름" />
    </label>
  </div>
  <Block variant="card" class="flex flex-col gap-3">
    <label class="flex flex-col gap-1 text-sm">
      폼 입력(카드 안)
      <Input variant="form" surface="card" placeholder="사용자 이름" />
    </label>
    <label class="flex flex-col gap-1 text-sm">
      폼 여러 줄(카드 안)
      <Textarea variant="form" surface="card" rows={2} />
    </label>
  </Block>
  <div class="flex items-center gap-2">
    <Input
      variant="outline-small"
      type="number"
      placeholder="최소"
      aria-label="최소"
      class="w-24 md:min-h-9"
    />
    <Input
      variant="outline-small"
      type="number"
      placeholder="최대"
      aria-label="최대"
      class="w-24 md:min-h-9"
    />
  </div>
  <Textarea
    variant="outline"
    bind:value={note}
    rows={3}
    placeholder="바깥선 입력"
    aria-label="바깥선 입력"
  />
</div>
