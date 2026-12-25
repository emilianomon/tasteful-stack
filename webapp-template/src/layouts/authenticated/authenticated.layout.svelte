<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Page } from '@self/atoms';
  import {
    AccountSettings,
    AccountSettingsOverlayController,
    Cmdk,
    CmdkOverlayController,
    Header,
    ProfileSettings,
    ProfileSettingsOverlayController,
    SideMenu,
    SideMenuOverlayController,
    WorkspaceSettings,
    WorkspaceSettingsOverlayController,
  } from '@self/overlays';
  import * as Sidebar from '@self/shadcn/components/ui/sidebar';
  import type { Snippet } from 'svelte';

  let { children }: { children: Snippet; } = $props();
  let isSideMenuOpened = $state(true);

  AccountSettingsOverlayController.create();
  CmdkOverlayController.create();
  ProfileSettingsOverlayController.create();
  SideMenuOverlayController.create();
  WorkspaceSettingsOverlayController.create();
</script>

<Page>
  <Sidebar.Provider bind:open={isSideMenuOpened}>
    <SideMenu />
    <Sidebar.Inset class={styles.inset}>
      <Header />
      <div class={styles.content}>
        {@render children()}
      </div>
    </Sidebar.Inset>
    <Cmdk />
    <AccountSettings />
    <ProfileSettings />
    <WorkspaceSettings />
  </Sidebar.Provider>
</Page>

<script lang='ts' module>
  const styles = {
    content: ctw`
      flex
      min-h-0
      min-w-0
      flex-1
      overflow-hidden
    `,
    inset: ctw`
      h-full
      w-full
      flex
      min-h-0
      min-w-0
      flex-1
      flex-col
      overflow-hidden
      bg-background
    `,
  } satisfies CtwStyles;
</script>
