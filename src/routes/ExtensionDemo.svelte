<script lang="ts">
  import {
    Alert,
    Block,
    Button,
    Checkbox,
    FormField,
    Pagination,
    ScoreInput,
    ScoreStars,
    SummaryPill,
    Textarea,
  } from '../lib/index.js';

  const max = 500;
  const uid = $props.id();
  const labels = {
    navigation: '리뷰 쪽',
    first: '첫 리뷰 쪽',
    previous: '이전 리뷰 쪽',
    next: '다음 리뷰 쪽',
    last: '마지막 리뷰 쪽',
  };
  const others = [
    { author: 'kuma', score: 10, body: '머리카락 물리가 자연스럽습니다.' },
    { author: 'neko', score: 6, body: '설명서가 짧아서 맞추기 어려웠어요.' },
  ];

  let pillShown = $state(true);
  let panelOpened = $state(false);
  let saved = $state(false);
  let score = $state(8);
  let body = $state('얼굴 표정이 많아서 좋아요.');
  let anonymous = $state(false);
  let page = $state(1);
</script>

<section aria-label="확장 프로그램 조합 미리보기" class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">확장 프로그램 조합 미리보기 (360px)</h3>
  <div class="flex min-h-11 flex-wrap items-center gap-2">
    {#if pillShown}
      <SummaryPill
        onclick={() => (panelOpened = true)}
        dismissLabel="요약 숨기기"
        ondismiss={() => (pillShown = false)}
      >
        <ScoreStars score={9} size="md" label="평점 4.5 / 5" />
        리뷰 128
      </SummaryPill>
    {:else}
      <Button
        type="button"
        size="small"
        variant="text"
        onclick={() => (pillShown = true)}>요약 다시 보이기</Button
      >
    {/if}
    <SummaryPill href="#{uid}-panel">리뷰 패널 링크</SummaryPill>
  </div>
  <div
    id="{uid}-panel"
    class="flex w-full max-w-90 flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950"
  >
    {#if panelOpened}
      <Alert>요약에서 리뷰 패널을 열었습니다.</Alert>
    {/if}
    {#if saved}
      <Alert
        tone="success"
        role="status"
        dismissLabel="저장 알림 닫기"
        ondismiss={() => (saved = false)}>리뷰를 저장했습니다.</Alert
      >
    {/if}
    <Alert tone="warning">판매가 끝난 상품입니다.</Alert>
    <Block variant="card" tone="brand" as="article" class="flex flex-col gap-2">
      <div class="flex items-center justify-between gap-2">
        <span class="text-sm font-semibold">내 리뷰</span>
        <ScoreStars {score} label="내 평점 {score / 2} / 5" />
      </div>
      <p class="text-sm leading-relaxed">{body}</p>
      <div class="flex gap-2">
        <Button type="button" size="small" surface="card">수정</Button>
        <Button type="button" size="small" variant="danger">삭제</Button>
      </div>
    </Block>
    <Block variant="card" class="flex flex-col gap-3">
      <ScoreInput
        bind:score
        label="확장 별점"
        clearLabel="확장 별점 지우기"
        size="compact"
      />
      <FormField
        label="리뷰"
        forId="{uid}-review"
        counter={{
          current: body.length,
          max,
          label: '글자 수',
          id: `${uid}-review-count`,
        }}
      >
        <Textarea
          id="{uid}-review"
          variant="outline"
          bind:value={body}
          rows={3}
          maxlength={max}
          aria-describedby="{uid}-review-count"
          class="resize-none"
        />
      </FormField>
      <Checkbox
        bind:checked={anonymous}
        description="이름 대신 익명으로 보입니다."
        class="md:min-h-0">익명으로 남기기</Checkbox
      >
      <Button
        type="button"
        variant="primary"
        size="small"
        class="self-end"
        onclick={() => (saved = true)}>리뷰 저장</Button
      >
    </Block>
    <ul class="flex flex-col gap-3">
      {#each others as review (review.author)}
        <li>
          <Block variant="card" class="flex flex-col gap-1">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-medium">{review.author}</span>
              <ScoreStars
                score={review.score}
                label="{review.author} 평점 {review.score / 2} / 5"
              />
            </div>
            <p class="text-sm leading-relaxed">{review.body}</p>
          </Block>
        </li>
      {/each}
    </ul>
    <Pagination
      variant="compact"
      {page}
      maxPage={5}
      {labels}
      onNavigate={(next) => (page = next)}
    />
  </div>
</section>
