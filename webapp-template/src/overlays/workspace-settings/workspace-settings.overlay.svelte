<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import * as Dialog from '@self/shadcn/components/ui/dialog';
  import * as Tabs from '@self/shadcn/components/ui/tabs';
  import { AppStore } from '@self/stores';

  import { General } from './general';
  import { Members } from './members';
  import { WorkspaceSettingsOverlayController } from './workspace-settings.overlay.controller.svelte';
  import { locale as l } from './workspace-settings.overlay.locale';

  const controller = WorkspaceSettingsOverlayController.get();

  function getOpen() {
    return controller.state.data.isOpened;
  }

  function updateOpen(value: boolean) {
    if(value) {
      controller.state.data.isOpened = true;
    } else {
      controller.close();
    }
  }

  function getActiveTab() {
    return controller.state.data.activeTab;
  }

  function updateActiveTab(value: string) {
    if(value !== 'general' && value !== 'members') {
      throw new Error('Workspace settings tab is invalid.');
    }

    controller.state.data.activeTab = value;
  }
</script>

<Dialog.Root bind:open={getOpen, updateOpen}>
  <Dialog.Content class={styles.content}>
    {@const locale = l(AppStore.state.data.locale)}
    {@const title = controller.state.data.mode === 'create'
      ? locale.addTitle
      : locale.settingsTitle}
    <Dialog.Header>
      <Dialog.Title>{title}</Dialog.Title>
      <Dialog.Description>{locale.description}</Dialog.Description>
    </Dialog.Header>

    {#if controller.state.data.mode === 'create'}
      <General />
    {:else}
      <Tabs.Root
        bind:value={getActiveTab, updateActiveTab}
        class={styles.tabs}
      >
        <Tabs.List class={styles.tabsList}>
          <Tabs.Trigger value='general'>{locale.generalTab}</Tabs.Trigger>
          <Tabs.Trigger value='members'>{locale.membersTab}</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content class={styles.tabContent} value='general'>
          <General />
        </Tabs.Content>
        <Tabs.Content class={styles.tabContent} value='members'>
          <Members />
        </Tabs.Content>
      </Tabs.Root>
    {/if}
  </Dialog.Content>
</Dialog.Root>

<script lang='ts' module>
  const styles = {
    content: ctw`
      max-h-[calc(100dvh-2rem)]
      overflow-y-auto
      sm:max-w-2xl
    `,
    tabContent: ctw`
      flex
      min-w-0
      flex-col
      gap-4
      pt-2
    `,
    tabs: ctw`
      min-w-0
      gap-4
    `,
    tabsList: ctw`
      grid
      w-full
      grid-cols-2
    `,
  } satisfies CtwStyles;
</script>
