<script lang="ts">
  import { ScoreInput, ScoreStars } from '../lib/index.js';

  const samples = [0, 3, 7, 10];

  let score = $state(6);
  let compact = $state(3);
</script>

<div class="flex flex-col gap-3">
  <h3 class="text-base font-semibold">별점</h3>
  <ul class="flex flex-col gap-2 text-neutral-500 dark:text-neutral-400">
    {#each samples as sample (sample)}
      <li>
        <ScoreStars
          score={sample}
          label="평점 {sample / 2} / 5"
          countText="({sample * 3})"
        />
        <ScoreStars
          variant="compact"
          score={sample}
          label={(stars) => `간략 평점 ${stars} / 5`}
        />
      </li>
    {/each}
    <li>
      <ScoreStars
        score={9}
        size="md"
        label="큰 평점 4.5 / 5"
        countText="(42)"
      />
    </li>
  </ul>
  <ScoreInput bind:score label="별점 입력" clearLabel="별점 지우기" />
  <ScoreInput
    bind:score={compact}
    label="좁은 별점 입력"
    clearLabel="좁은 별점 지우기"
    size="compact"
  />
  <ScoreInput score={4} label="비활성 별점 입력" disabled />
</div>
