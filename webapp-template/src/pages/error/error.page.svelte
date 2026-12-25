<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { SiriOrb } from '@packages/siri-orb';
  import { Page, PageContent } from '@self/atoms';
  import {
    authenticatedRoutes,
    router,
    unauthenticatedRoutes,
  } from '@self/router';
  import { Button } from '@self/shadcn/components/ui/button';
  import { AppStore, UserStore } from '@self/stores';

  import { locale as l } from './error.page.locale';

  function recover() {
    const route = UserStore.state.data.isAuthenticated
      ? authenticatedRoutes.home
      : unauthenticatedRoutes.authentication;

    void router.navigate(route, {
      replace: true,
      viewTransition: true,
    });
  }
</script>

<Page>
  <PageContent class={styles.pageContent}>
    {@const locale = l(AppStore.state.data.locale)}
    {@const ctaLabel = UserStore.state.data.isAuthenticated
      ? locale.backHomeLabel
      : locale.goToLoginLabel}
    <SiriOrb size='64px' />
    <div class={styles.copy}>
      <h1 class={styles.title}>{locale.title}</h1>
      <p class={styles.message}>{locale.fallbackMessage}</p>
    </div>
    <Button onclick={recover}>{ctaLabel}</Button>
  </PageContent>
</Page>

<script lang='ts' module>
  const styles = {
    copy: ctw`
      flex
      max-w-md
      flex-col
      gap-2
      text-center
    `,
    message: ctw`
      text-sm
      leading-6
      text-muted-foreground
    `,
    pageContent: ctw`
      items-center
      justify-center
      gap-6
      px-4
      py-10
    `,
    title: ctw`
      text-2xl
      font-semibold
    `,
  } satisfies CtwStyles;
</script>
