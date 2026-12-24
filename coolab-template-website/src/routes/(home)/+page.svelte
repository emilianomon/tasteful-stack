<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Nav } from '@self/components/nav';
  import { SeoHead } from '@self/components/seo-head';
  import { seo } from '@self/consts';
  import { AppStore } from '@self/stores';

  import { Features } from './features';
  import { Footer } from './footer';
  import { Hero } from './hero';
  import { HowItWorks } from './how-it-works';
  import { locale as l } from './page.locale';

  let locale = $derived(l(AppStore.locale));
  let structuredData = $derived([
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: seo.siteName,
      url: `${seo.siteUrl}/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      applicationCategory: 'BusinessApplication',
      description: locale.description,
      name: seo.siteName,
      operatingSystem: 'Web',
      url: `${seo.siteUrl}/`,
    },
  ]);
</script>

<SeoHead
  canonicalPath='/'
  description={locale.description}
  structuredData={structuredData}
  title={locale.title}
/>

<div class={`${styles.page} home-scroll-page`}>
  <Nav />
  <main class={styles.main}>
    <div class='home-scroll-snap-target'>
      <Hero />
    </div>
    <div id='how-it-works' class='home-scroll-snap-target'>
      <HowItWorks />
    </div>
    <div id='features' class='home-scroll-snap-target'>
      <Features />
    </div>
  </main>
  <div class='home-scroll-snap-target'>
    <Footer />
  </div>
</div>

<style>
  @media (min-width: 768px) and (min-height: 700px) {
    :global(html:has(.home-scroll-page)) {
      scroll-behavior: smooth;
      scroll-padding-top: 3.5rem;
      scroll-snap-type: y mandatory;
    }

    :global(.home-scroll-page .home-scroll-snap-target) {
      scroll-snap-align: start;
      scroll-snap-stop: always;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    :global(html:has(.home-scroll-page)) {
      scroll-behavior: auto;
    }
  }
</style>

<script lang='ts' module>
  const styles = {
    main: ctw`
      flex
      flex-col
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
