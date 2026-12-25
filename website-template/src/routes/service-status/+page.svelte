<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Nav } from '@self/components/nav';
  import { SeoHead } from '@self/components/seo-head';
  import { AppStore } from '@self/stores';

  import { Incidents } from './incidents';
  import { locale as l } from './page.locale';
  import { Uptime } from './uptime';

  let locale = $derived(l(AppStore.locale));
</script>

<SeoHead
  canonicalPath='/service-status'
  description={locale.description}
  title={locale.title}
/>

<div class={`${styles.page} service-status-scroll-page`}>
  <Nav />
  <main class={styles.main}>
    <div class={styles.container}>
      <Uptime />
      <Incidents />
    </div>
  </main>
</div>

<style>
  :global(html:has(.service-status-scroll-page)) {
    scroll-behavior: smooth;
    scroll-padding-top: 3.5rem;
  }

  @media (prefers-reduced-motion: reduce) {
    :global(html:has(.service-status-scroll-page)) {
      scroll-behavior: auto;
    }
  }
</style>

<script lang='ts' module>
  const styles = {
    container: ctw`
      mx-auto
      grid
      min-w-0
      w-full
      max-w-4xl
      gap-6
      px-5
      py-10
      lg:px-8
      lg:py-16
    `,
    main: ctw`
      flex-1
    `,
    page: ctw`
      flex
      min-h-svh
      flex-col
      bg-background
      text-foreground
    `,
  } satisfies CtwStyles;
</script>
