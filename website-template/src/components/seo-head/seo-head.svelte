<script lang='ts'>
  import { seo } from '@self/consts';
  import { AppStore } from '@self/stores';
  import type { LocaleCode } from '@self/types';

  type Props = {
    canonicalPath: string;
    description: string;
    robots?: string;
    structuredData?: ReadonlyArray<Record<string, unknown>>;
    title: string;
    type?: 'article' | 'website';
  };

  let {
    canonicalPath,
    description,
    robots = seo.defaultRobots,
    structuredData = [],
    title,
    type = 'website',
  }: Props = $props();
  let canonicalUrl = $derived(resolveSiteUrl(canonicalPath));
  let imageUrl = $derived(resolveSiteUrl(seo.imagePath));
  let openGraphLocale = $derived(resolveOpenGraphLocale(AppStore.locale));
  let structuredDataJson = $derived(JSON.stringify(structuredData));

  function resolveSiteUrl(path: string) {
    return new URL(path, seo.siteUrl).toString();
  }

  function resolveOpenGraphLocale(locale: LocaleCode) {
    switch(locale) {
      case 'ptBr':
        return 'pt_BR';
      case 'esEs':
        return 'es_ES';
      case 'enUs':
        return 'en_US';
    }
  }
</script>

<svelte:head>
  <title>{title}</title>
  <link rel='canonical' href={canonicalUrl} />
  <meta
    name='description'
    content={description}
  />
  <meta
    name='robots'
    content={robots}
  />
  <meta
    property='og:description'
    content={description}
  />
  <meta
    property='og:image'
    content={imageUrl}
  />
  <meta
    property='og:image:height'
    content={seo.imageHeight}
  />
  <meta
    property='og:image:width'
    content={seo.imageWidth}
  />
  <meta
    property='og:locale'
    content={openGraphLocale}
  />
  <meta
    property='og:site_name'
    content={seo.siteName}
  />
  <meta
    property='og:title'
    content={title}
  />
  <meta
    property='og:type'
    content={type}
  />
  <meta
    property='og:url'
    content={canonicalUrl}
  />
  <meta
    name='twitter:card'
    content='summary_large_image'
  />
  <meta
    name='twitter:description'
    content={description}
  />
  <meta
    name='twitter:image'
    content={imageUrl}
  />
  <meta
    name='twitter:image:height'
    content={seo.imageHeight}
  />
  <meta
    name='twitter:image:width'
    content={seo.imageWidth}
  />
  <meta
    name='twitter:title'
    content={title}
  />
  <meta
    name='twitter:url'
    content={canonicalUrl}
  />
  {#if structuredData.length > 0}
    <svelte:element this={'script'} type='application/ld+json'>
      {structuredDataJson}
    </svelte:element>
  {/if}
</svelte:head>
