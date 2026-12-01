<script lang="ts">
  import {
    ListSkeleton,
    ProductGridSkeleton,
    TextSkeleton,
  } from '../lib/index.js';

  const labels = { loading: '불러오는 중', slow: '조금 오래 걸리고 있습니다.' };
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">불러오는 중</h3>
  <TextSkeleton {labels} width="w-48" />
  <ListSkeleton {labels} count={2} avatar />
  <ProductGridSkeleton {labels} count={2} gridClass="grid grid-cols-2 gap-3" />
</div>
