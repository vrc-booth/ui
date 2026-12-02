<script lang="ts">
  import { BackLink, Button, NavigationProgress } from '../lib/index.js';

  let pending = $state(false);
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">쪽 이동 진행 막대</h3>
  <div
    class="relative h-11 transform-gpu overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800"
  >
    <NavigationProgress {pending} label="불러오는 중" />
  </div>
  <Button onclick={() => (pending = !pending)} aria-pressed={pending}
    >진행 막대 보이기</Button
  >

  <h3 class="text-base font-semibold">뒤로 링크</h3>
  <BackLink href="#back-link" label="상품으로 돌아가기" />
</div>
