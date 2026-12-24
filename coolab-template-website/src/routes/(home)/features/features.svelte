<script lang='ts'>
  import {
    Cable,
    ChartNoAxesGantt,
    Hash,
    MessageCircle,
    MessageSquareLock,
    Workflow,
  } from '@lucide/svelte';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { AppStore } from '@self/stores';

  import { locale as l } from './features.locale';

  const featureIcons = [
    Hash,
    ChartNoAxesGantt,
    Workflow,
    Cable,
    MessageSquareLock,
    MessageCircle,
  ];

  let locale = $derived(l(AppStore.locale));
  let features = $derived(locale.features.map(resolveFeature));

  function resolveFeature(feature: ReturnType<typeof l>['features'][number], index: number) {
    return {
      ...feature,
      icon: featureIcons[index] ?? MessageCircle,
    };
  }
</script>

<section class={styles.section}>
  <div class={styles.container}>
    <div class={styles.copy}>
      <span class={styles.tagline}>{locale.tagline}</span>
      <h2 class={styles.heading}>
        {locale.heading}
      </h2>
      <p class={styles.body}>
        {locale.body}
      </p>
    </div>

    <div class={styles.cards}>
      {#each features as feature (feature.id)}
        <article class={styles.card}>
          <div class={styles.cardHeader}>
            <div class={styles.cardIconWrapper}>
              <feature.icon class={styles.cardIcon} />
            </div>
            <h3 class={styles.cardTitle}>{feature.title}</h3>
          </div>
          <p class={styles.cardBody}>
            {feature.description}
          </p>
        </article>
      {/each}
    </div>
  </div>
</section>

<script lang='ts' module>
  const styles = {
    body: ctw`
      max-w-2xl
      text-lg
      leading-8
      text-pretty
      text-muted-foreground
    `,
    card: ctw`
      grid
      gap-3
      rounded-lg
      border
      bg-background
      p-4
      shadow-2xs
    `,
    cardBody: ctw`
      text-sm
      leading-6
      text-pretty
      text-muted-foreground
    `,
    cardHeader: ctw`
      flex
      items-center
      gap-3
    `,
    cardIcon: ctw`
      size-4
      text-primary
    `,
    cardIconWrapper: ctw`
      flex
      size-8
      shrink-0
      items-center
      justify-center
      rounded-md
      border
      border-secondary/20
      bg-secondary/10
    `,
    cardTitle: ctw`
      text-base
      font-medium
      tracking-tight
    `,
    cards: ctw`
      grid
      gap-3
      self-center
      sm:grid-cols-2
    `,
    container: ctw`
      mx-auto
      grid
      w-full
      max-w-7xl
      gap-12
      px-5
      lg:grid-cols-[0.95fr_1.05fr]
      lg:gap-16
      lg:px-8
    `,
    copy: ctw`
      flex
      max-w-3xl
      flex-col
      gap-5
    `,
    heading: ctw`
      text-4xl
      font-medium
      tracking-tight
      text-balance
      lg:text-4xl
    `,
    section: ctw`
      flex
      min-h-[calc(100dvh-3.5rem)]
      items-center
      py-16
      lg:py-24
    `,
    tagline: ctw`
      text-base
      font-medium
      text-secondary
    `,
  } satisfies CtwStyles;
</script>
