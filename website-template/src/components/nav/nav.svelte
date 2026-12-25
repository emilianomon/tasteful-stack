<script lang='ts'>
  import Menu from '@lucide/svelte/icons/menu';
  import X from '@lucide/svelte/icons/x';
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import websiteTemplateLogo from '@self/assets/website-template-logo.svg';
  import { LanguageSelector } from '@self/components/language-selector';
  import { StartNowButton } from '@self/components/start-now-button';
  import { ThemeSwitch } from '@self/components/theme-switch';
  import { routes } from '@self/consts';
  import { Button } from '@self/shadcn/components/ui/button';
  import { AppStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { onNavigate } from '$app/navigation';
  import { resolve } from '$app/paths';

  import { locale as l } from './nav.locale';

  let isSectionMenuOpen = $state(false);
  let sectionMenuTrigger: HTMLButtonElement | null = $state(null);
  let locale = $derived(l(AppStore.locale));
  let links = $derived([
    { href: resolve(routes.howItWorks), id: 'how-it-works', label: locale.links.howItWorks },
    { href: resolve(routes.features), id: 'features', label: locale.links.features },
    { href: resolve(routes.serviceStatus), id: 'service-status', label: locale.links.serviceStatus },
  ]);

  onNavigate(() => {
    closeSectionMenu();
  });

  function closeSectionMenu() {
    isSectionMenuOpen = false;
  }

  function toggleSectionMenu() {
    isSectionMenuOpen = !isSectionMenuOpen;
  }

  function handleWindowKeydown(event: KeyboardEvent) {
    if(event.key === 'Escape' && isSectionMenuOpen) {
      closeSectionMenu();
      sectionMenuTrigger?.focus();
    }
  }
</script>

<svelte:window onkeydown={handleWindowKeydown} />

<header class={styles.header}>
  <div class={styles.container}>
    <a href={resolve(routes.home)} class={styles.brandLink} aria-label={locale.homeAriaLabel}>
      <img src={websiteTemplateLogo} alt='' class={styles.brandLogo} />
    </a>

    <nav class={styles.nav} aria-label={locale.primaryAriaLabel}>
      {#each links as link (link.id)}
        <Button variant='ghost' size='sm' href={link.href}>{link.label}</Button>
      {/each}
    </nav>

    <div class={styles.actions}>
      <LanguageSelector class={styles.languageSelector} />
      <ThemeSwitch />
      <StartNowButton class={styles.startNowButton} />
      <Button
        bind:ref={sectionMenuTrigger}
        variant='ghost'
        size='icon-sm'
        class={ccm(styles.sectionMenuTrigger, cursorPointer)}
        aria-label={isSectionMenuOpen ? locale.closeSectionMenuAriaLabel : locale.openSectionMenuAriaLabel}
        aria-controls='section-menu'
        aria-expanded={isSectionMenuOpen}
        onclick={toggleSectionMenu}
      >
        {#if isSectionMenuOpen}
          <X />
        {:else}
          <Menu />
        {/if}
      </Button>
    </div>
  </div>

  {#if isSectionMenuOpen}
    <button
      class={styles.sectionMenuBackdrop}
      aria-label={locale.closeSectionMenuAriaLabel}
      tabindex='-1'
      type='button'
      onclick={closeSectionMenu}
    ></button>

    <aside id='section-menu' class={styles.sectionMenu}>
      <nav class={styles.sectionMenuNav} aria-label={locale.primaryAriaLabel}>
        {#each links as link (link.id)}
          <Button
            variant='ghost'
            size='sm'
            href={link.href}
            class={styles.sectionMenuLink}
            onclick={closeSectionMenu}
          >
            {link.label}
          </Button>
        {/each}
      </nav>
      <StartNowButton class={styles.sectionMenuCta} />
    </aside>
  {/if}
</header>

<script lang='ts' module>
  const styles = {
    actions: ctw`
      flex
      items-center
      gap-1.5
    `,
    brandLink: ctw`
      flex
      min-w-0
      items-center
      gap-2
    `,
    brandLogo: ctw`
      h-5
      w-auto
      min-w-0
      object-contain
      object-left
      sm:h-8
    `,
    container: ctw`
      mx-auto
      flex
      h-14
      w-full
      max-w-7xl
      items-center
      justify-between
      gap-2
      px-3
      sm:gap-4
      sm:px-5
      lg:px-8
    `,
    header: ctw`
      sticky
      top-0
      z-50
      border-b
      bg-background/95
      backdrop-blur
    `,
    languageSelector: ctw`
      w-20
      sm:w-24
    `,
    nav: ctw`
      hidden
      items-center
      lg:flex
    `,
    sectionMenu: ctw`
      fixed
      top-14
      right-0
      z-50
      h-[calc(100svh-3.5rem)]
      w-64
      max-w-[min(20rem,calc(100vw-2rem))]
      border-l
      bg-background
      p-3
      shadow-lg
      lg:hidden
    `,
    sectionMenuBackdrop: ctw`
      fixed
      inset-x-0
      top-14
      bottom-0
      z-40
      bg-background/50
      backdrop-blur-sm
      lg:hidden
    `,
    sectionMenuCta: ctw`
      mt-3
      w-full
    `,
    sectionMenuLink: ctw`
      w-full
      justify-start
    `,
    sectionMenuNav: ctw`
      flex
      flex-col
      gap-1
    `,
    sectionMenuTrigger: ctw`
      lg:hidden
    `,
    startNowButton: ctw`
      hidden
      h-7
      gap-1
      rounded-[min(var(--radius-md),12px)]
      px-2.5
      text-[0.8rem]
      sm:inline-flex
    `,
  } satisfies CtwStyles;
</script>
