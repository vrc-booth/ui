<script lang="ts">
  import { IconSearchOff } from '@tabler/icons-svelte';
  import { Block, Button, EmptyState, LoadError } from '../lib/index.js';

  const labels = { message: '목록을 불러오지 못했습니다.', retry: '다시 시도' };

  let pending = $state(false);

  const retry = () => {
    pending = true;
    setTimeout(() => (pending = false), 1500);
  };
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">빈 상태와 오류</h3>
  <EmptyState
    icon={IconSearchOff}
    title="조건에 맞는 상품이 없습니다."
    description="검색어를 줄이거나 필터를 지워 보세요."
  >
    <Button variant="primary" href="#empty">전체 상품 보기</Button>
    <Button type="button">필터 지우기</Button>
  </EmptyState>
  <LoadError variant="block" {labels} {pending} onretry={retry} />
  <LoadError {labels} {pending} onretry={retry} />
  <Block variant="card" padding="lg">
    <LoadError {labels} {pending} onretry={retry} surface="card" />
  </Block>
</div>
