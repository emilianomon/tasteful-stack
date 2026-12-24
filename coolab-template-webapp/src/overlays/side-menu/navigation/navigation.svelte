<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import {
    authenticatedRoutes,
    normalizePathname,
    router,
  } from '@self/router';
  import * as Sidebar from '@self/shadcn/components/ui/sidebar';
  import { AppStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { SideMenuOverlayController } from '../side-menu.overlay.controller.svelte';
  import { locale as l } from './navigation.locale';

  const controller = SideMenuOverlayController.get();
  const sidebar = Sidebar.useSidebar();

  let locale = $derived(l(AppStore.state.data.locale));

  function navigationHandler(route: '/' | '/usage') {
    async function handleNavigation() {
      await controller.navigate(route);

      if(sidebar.isMobile) {
        sidebar.setOpenMobile(false);
      }
    }

    return handleNavigation;
  }

</script>

<nav aria-label={locale.navigationLabel}>
  <Sidebar.Group>
    {@const activeRoute = normalizePathname(router.route.pathname)}
    <Sidebar.GroupLabel class={styles.label}>{locale.navigationLabel}</Sidebar.GroupLabel>
    <Sidebar.GroupContent>
      <Sidebar.Menu>
        <Sidebar.MenuItem>
          <Sidebar.MenuButton
            aria-current={activeRoute === authenticatedRoutes.home
              ? 'page'
              : undefined}
            class={styles.navigationButton({
              isActive: activeRoute === authenticatedRoutes.home,
            })}
            isActive={activeRoute === authenticatedRoutes.home}
            onclick={navigationHandler(authenticatedRoutes.home)}
          >
            <Icon type='house' />
            <span>{locale.homeLabel}</span>
          </Sidebar.MenuButton>
        </Sidebar.MenuItem>
        <Sidebar.MenuItem>
          <Sidebar.MenuButton
            aria-current={activeRoute === authenticatedRoutes.usage
              ? 'page'
              : undefined}
            class={styles.navigationButton({
              isActive: activeRoute === authenticatedRoutes.usage,
            })}
            isActive={activeRoute === authenticatedRoutes.usage}
            onclick={navigationHandler(authenticatedRoutes.usage)}
          >
            <Icon type='chart-line' />
            <span>{locale.usageLabel}</span>
          </Sidebar.MenuButton>
        </Sidebar.MenuItem>
      </Sidebar.Menu>
    </Sidebar.GroupContent>
  </Sidebar.Group>
</nav>

<script lang='ts' module>
  const styles = {
    label: ctw`
      text-[0.6rem]
      tracking-widest
      uppercase
    `,
    navigationButton: (input: { isActive: boolean; }) => ctw`
      ${cursorPointer}
      ${input.isActive
        ? ctw`
          hover:bg-sidebar-accent!
          hover:text-sidebar-accent-foreground!
        `
        : ctw`
          hover:bg-sidebar-accent/40!
          hover:text-sidebar-foreground!
        `}
    `,
  } satisfies CtwStyles;
</script>
