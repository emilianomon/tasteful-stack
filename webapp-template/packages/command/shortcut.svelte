<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    class: className,
    children,
    ...props
  }: HTMLAttributes<HTMLElement> & {
    children?: Snippet;
  } = $props();
</script>
<kbd class={ccm(styles.shortcut, className)} {...props}>
  {@render children?.()}
</kbd>

<script lang='ts' module>
  const styles = {
    shortcut: ctw`
      hidden
      rounded
      border
      border-border
      bg-muted
      px-1.5
      py-0.5
      text-xs
      font-medium
      text-muted-foreground
      sm:inline-flex
    `,
  } satisfies CtwStyles;
</script>
