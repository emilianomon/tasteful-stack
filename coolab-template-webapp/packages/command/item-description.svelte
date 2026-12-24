<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    class: className,
    children,
    ...props
  }: HTMLAttributes<HTMLSpanElement> & {
    children?: Snippet;
  } = $props();
</script>

<span class={ccm(styles.description, className)} {...props}>
  {@render children?.()}
</span>

<script lang='ts' module>
  const styles = {
    description: ctw`
      block
      max-w-full
      truncate
      text-xs
      text-muted-foreground
    `,
  } satisfies CtwStyles;
</script>
