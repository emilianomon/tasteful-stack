<script lang='ts'>
  import './layout.css';

  import favicon from '@self/assets/favicon.svg';
  import { AppStore } from '@self/stores';
  import type { Snippet } from 'svelte';
  import { untrack } from 'svelte';

  import { onNavigate } from '$app/navigation';

  import type { LayoutData } from './$types';

  type Props = {
    children: Snippet;
    data: LayoutData;
  };

  let { children, data }: Props = $props();
  AppStore.set(untrack(() => data.preferences));

  $effect(() => {
    const { preferences } = data;

    untrack(() => {
      AppStore.set(preferences);
    });
  });

  onNavigate((navigation) => {
    if(!document.startViewTransition || !navigation.to?.route.id) {
      return;
    }

    if(navigation.from?.url.pathname === navigation.to.url.pathname &&
      navigation.from.url.search === navigation.to.url.search) {
      return;
    }

    return new Promise<void>((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });
</script>

<svelte:head><link rel='icon' href={favicon} /></svelte:head>
{@render children()}
