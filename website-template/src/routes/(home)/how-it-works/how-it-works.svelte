<script lang='ts'>
  import {
    Cable,
    Rocket,
    Settings2,
    TrendingUp,
    Users,
  } from '@lucide/svelte';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { AppStore } from '@self/stores';

  import { locale as l } from './how-it-works.locale';

  const itemIcons = [
    Rocket,
    Settings2,
    Users,
    Cable,
    TrendingUp,
  ];

  let locale = $derived(l(AppStore.locale));
  let items = $derived(locale.items.map(resolveItem));

  function resolveItem(item: ReturnType<typeof l>['items'][number], index: number) {
    return {
      ...item,
      icon: itemIcons[index] ?? Rocket,
    };
  }
</script>

<section class={styles.section}>
  <div class={styles.container}>
    <div class={styles.copy}>
      <p class={styles.eyebrow}>{locale.eyebrow}</p>
      <h2 class={styles.headline}>{locale.headline}</h2>
    </div>

    <div class={styles.cards}>
      {#each items as item (item.id)}
        <article class={styles.card}>
          <div class={styles.cardHeader}>
            <div class={styles.iconWrapper}>
              <item.icon class={styles.icon} />
            </div>
            <h3 class={styles.cardTitle}>{item.title}</h3>
          </div>
          <p class={styles.cardBody}>{item.description}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<script lang='ts' module>
  const styles = {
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
      lg:grid-cols-3
    `,
    container: ctw`
      mx-auto
      grid
      w-full
      max-w-7xl
      gap-12
      px-5
      lg:gap-16
      lg:px-8
    `,
    copy: ctw`
      flex
      max-w-3xl
      flex-col
      gap-5
    `,
    eyebrow: ctw`
      text-base
      font-medium
      uppercase
      text-secondary
    `,
    headline: ctw`
      max-w-3xl
      text-4xl
      font-medium
      leading-tight
      tracking-tight
      text-balance
      lg:text-4xl
    `,
    icon: ctw`
      size-5
      text-primary
    `,
    iconWrapper: ctw`
      flex
      size-10
      shrink-0
      items-center
      justify-center
      rounded-md
      border
      border-secondary/20
      bg-secondary/10
    `,
    section: ctw`
      flex
      min-h-[calc(100dvh-3.5rem)]
      items-center
      py-16
      lg:py-24
    `,
  } satisfies CtwStyles;
</script>
