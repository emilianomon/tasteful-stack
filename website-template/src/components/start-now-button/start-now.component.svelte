<script lang='ts'>
  import { ArrowRight } from '@lucide/svelte';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { platformUrl } from '@self/consts';
  import { Button } from '@self/shadcn/components/ui/button';
  import { AppStore } from '@self/stores';

  import { locale as l } from './start-now.component.locale';

  let { class: className }: { class?: string; } = $props();
  let locale = $derived(l(AppStore.locale));
</script>

<Button href={platformUrl} class={className}>
  {locale.label}
  <ArrowRight class={styles.icon} />
</Button>

<script lang='ts' module>
  const styles = {
    icon: ctw`
      size-4
    `,
  } satisfies CtwStyles;
</script>
