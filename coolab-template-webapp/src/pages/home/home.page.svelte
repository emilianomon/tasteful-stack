<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { SiriOrb } from '@packages/siri-orb';
  import { PageContent } from '@self/atoms';
  import { Card, CardContent } from '@self/shadcn/components/ui/card';
  import { AppStore, UserStore } from '@self/stores';

  import { locale as l } from './home.page.locale';

</script>

<PageContent class={styles.pageContent}>
  {@const locale = l(AppStore.state.data.locale)}
  <Card class={styles.card}>
    <CardContent class={styles.cardContent}>
      <SiriOrb size='64px' />
      <div class={styles.copy}>
        <p class={styles.eyebrow}>{locale.signedInAs(UserStore.state.data.email)}</p>
        <h1 class={styles.title}>{locale.title}</h1>
        <p class={styles.description}>{locale.description}</p>
      </div>
    </CardContent>
  </Card>
</PageContent>

<script lang='ts' module>
  const styles = {
    card: ctw`
      w-full
      max-w-2xl
    `,
    cardContent: ctw`
      flex
      flex-col
      items-start
      gap-6
      p-2
      sm:flex-row
      sm:items-center
    `,
    copy: ctw`
      flex
      min-w-0
      flex-col
      gap-2
    `,
    description: ctw`
      max-w-xl
      text-sm
      leading-6
      text-muted-foreground
    `,
    eyebrow: ctw`
      truncate
      text-xs
      font-medium
      text-primary
    `,
    pageContent: ctw`
      items-center
      justify-center
      px-4
      py-10
    `,
    title: ctw`
      text-2xl
      font-semibold
      tracking-tight
    `,
  } satisfies CtwStyles;
</script>
