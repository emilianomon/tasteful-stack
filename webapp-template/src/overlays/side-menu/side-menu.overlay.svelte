<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import * as Sidebar from '@self/shadcn/components/ui/sidebar';

  import { Account } from './account';
  import { Navigation } from './navigation';
  import { Workspaces } from './workspaces';
</script>

<Sidebar.Root class={styles.root} collapsible='offcanvas'>
  <Sidebar.Header>
    <Workspaces />
  </Sidebar.Header>
  <Sidebar.Content>
    <Navigation />
  </Sidebar.Content>
  <Sidebar.Footer>
    <Account />
  </Sidebar.Footer>
</Sidebar.Root>

<script lang='ts' module>
  const styles = {
    root: ctw`
      w-(--sidebar-width)!
    `,
  } satisfies CtwStyles;
</script>
