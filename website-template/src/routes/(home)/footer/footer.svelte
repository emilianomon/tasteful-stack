<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { routes, seo } from '@self/consts';
  import { AppStore } from '@self/stores';

  import { resolve } from '$app/paths';

  import { locale as l } from './footer.locale';

  let locale = $derived(l(AppStore.locale));
  let navigation = $derived([
    {
      id: 'menu',
      links: [
        { external: false, href: resolve(routes.howItWorks), id: 'how-it-works', label: locale.links.howItWorks },
        { external: false, href: resolve(routes.features), id: 'features', label: locale.links.features },
        { external: false, href: resolve(routes.serviceStatus), id: 'service-status', label: locale.links.serviceStatus },
      ],
      title: locale.sections.menu,
    },
    {
      id: 'resources',
      links: [
        { external: true, href: `${seo.siteUrl}/docs`, id: 'docs', label: locale.links.docs },
        { external: true, href: `${seo.siteUrl}/help`, id: 'help-center', label: locale.links.helpCenter },
        { external: true, href: `${seo.siteUrl}/changelog`, id: 'changelog', label: locale.links.changelog },
      ],
      title: locale.sections.resources,
    },
    {
      id: 'legal',
      links: [
        { external: true, href: `${seo.siteUrl}/privacy`, id: 'privacy', label: locale.links.privacy },
        { external: true, href: `${seo.siteUrl}/terms`, id: 'terms', label: locale.links.terms },
        { external: true, href: `${seo.siteUrl}/cookies`, id: 'cookies', label: locale.links.cookies },
      ],
      title: locale.sections.legal,
    },
  ]);
</script>

<!-- URLs in this component are either returned by resolve() or absolute values from the site configuration. -->
<!-- eslint-disable svelte/no-navigation-without-resolve -->
<footer class={styles.footer} aria-label={locale.footerAriaLabel}>
  <div class={styles.container}>
    <nav class={styles.nav} aria-label={locale.navigationAriaLabel}>
      {#each navigation as section (section.id)}
        <div class={styles.navSection}>
          <h3 class={styles.navTitle}>{section.title}</h3>
          <ul class={styles.linkList}>
            {#each section.links as link (link.id)}
              <li class={styles.linkItem}>
                {#if link.external}
                  <a
                    href={link.href}
                    class={styles.link}
                    rel='noreferrer'
                    target='_blank'
                  >
                    {link.label}
                  </a>
                {:else}
                  <a href={link.href} class={styles.link}>{link.label}</a>
                {/if}
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </nav>

    <div class={styles.divider} aria-hidden='true'></div>

    <div class={styles.copyrightWrapper}>
      <p class={styles.copyright}>
        {locale.copyright}
      </p>
    </div>
  </div>
</footer>
<!-- eslint-enable svelte/no-navigation-without-resolve -->

<script lang='ts' module>
  const styles = {
    container: ctw`
      mx-auto
      flex
      w-full
      max-w-7xl
      flex-col
      gap-5
      px-5
      lg:gap-9
      lg:px-8
    `,
    copyright: ctw`
      text-sm
      text-muted-foreground
    `,
    copyrightWrapper: ctw`
      flex
      items-center
    `,
    divider: ctw`
      h-px
      w-full
      bg-border
    `,
    footer: ctw`
      flex
      items-center
      w-full
      bg-background
      py-12
      md:min-h-[calc(100dvh-3.5rem)]
      lg:py-20
    `,
    link: ctw`
      flex
      items-center
      gap-1
      transition-colors
      hover:text-secondary
    `,
    linkItem: ctw`
      text-base
    `,
    linkList: ctw`
      flex
      flex-col
      gap-3
    `,
    nav: ctw`
      grid
      gap-12
      sm:grid-cols-3
      lg:gap-12
    `,
    navSection: ctw`
      flex
      flex-col
      gap-2.5
    `,
    navTitle: ctw`
      text-sm
      font-medium
      text-muted-foreground
    `,
  } satisfies CtwStyles;
</script>
