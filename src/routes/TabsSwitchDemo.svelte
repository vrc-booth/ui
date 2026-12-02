<script lang="ts">
  import { Switch, Tabs } from '../lib/index.js';

  let tab = $state('product');
  let on = $state(false);

  const wideTabs = [
    '프로필',
    '리뷰',
    '댓글',
    '컬렉션',
    '메모',
    '아바타',
    '알림',
    '세션',
    '남용 기록',
  ].map((label) => ({ key: label, label, href: '#tabs' }));

  const items = $derived(
    [
      { key: 'product', label: '상품 리뷰' },
      { key: 'shop', label: '상점 리뷰' },
      { key: 'comment', label: '댓글' },
    ].map((item) => ({ ...item, onselect: () => (tab = item.key) })),
  );
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">탭과 스위치</h3>
  <Tabs {items} current={tab} />
  <section aria-label="줄바꿈 탭">
    <Tabs items={wideTabs} current="리뷰" class="flex-wrap" />
  </section>
  <Switch
    checked={on}
    onCheckedChange={(next) => (on = next)}
    class="text-sm text-neutral-600 dark:text-neutral-400">자동 번역</Switch
  >
  <Switch
    checked={false}
    disabled
    class="text-sm text-neutral-600 dark:text-neutral-400"
    >꺼진 채로 비활성</Switch
  >
  <Switch
    checked
    disabled
    class="text-sm text-neutral-600 dark:text-neutral-400"
    >켜진 채로 비활성</Switch
  >
</div>
