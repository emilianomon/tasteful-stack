<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { CommandItem as CommandItemPrimitive, type ItemProps } from 'cmdk-sv';
  import type { Snippet } from 'svelte';

  let {
    class: className,
    children,
    ...restProps
  }: ItemProps & {
    children?: Snippet;
  } = $props();
</script>
<CommandItemPrimitive class={ccm(styles.item, className)} {...restProps}>
  {@render children?.()}
</CommandItemPrimitive>

<script lang='ts' module>
  const styles = {
    item: ctw`
      flex
      min-h-12
      cursor-default
      select-none
      items-center
      gap-3
      rounded-md
      px-2
      py-2
      text-sm
      transition-none
      outline-none
      data-disabled:pointer-events-none
      data-disabled:opacity-50
      data-selected:bg-accent
      data-selected:text-accent-foreground
      [&,&_*]:cursor-pointer
    `,
  } satisfies CtwStyles;
</script>
