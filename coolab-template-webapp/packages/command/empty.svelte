<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    class: className,
    children,
    ...props
  }: HTMLAttributes<HTMLDivElement> & {
    children?: Snippet;
  } = $props();
</script>
<div class={ccm(styles.empty, className)} {...props}>
  {@render children?.()}
</div>

<script lang='ts' module>
  const styles = {
    empty: ctw`
      px-4
      py-8
      text-center
      text-sm
      text-muted-foreground
    `,
  } satisfies CtwStyles;
</script>
