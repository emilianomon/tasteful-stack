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
<span class={ccm(styles.icon, className)} {...props}>
  {@render children?.()}
</span>

<script lang='ts' module>
  const styles = {
    icon: ctw`
      size-4
      shrink-0
      text-muted-foreground
    `,
  } satisfies CtwStyles;
</script>
