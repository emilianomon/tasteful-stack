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

<div class={ccm(styles.labels, className)} {...props}>
  {@render children?.()}
</div>

<script lang='ts' module>
  const styles = {
    labels: ctw`
      flex
      min-w-0
      flex-1
      flex-col
      gap-0.5
      overflow-hidden
      [&>span:first-child]:truncate
    `,
  } satisfies CtwStyles;
</script>
