<script lang='ts' module>
  import { cn, type WithElementRef } from '@self/shadcn/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  export type CardDescriptionProps = WithElementRef<HTMLAttributes<HTMLParagraphElement>>;
</script>

<script lang='ts'>
  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: CardDescriptionProps = $props();
</script>

<p
  bind:this={ref}
  data-slot='card-description'
  class={cn('text-sm text-muted-foreground', className)}
  {...restProps}
>
  {@render children?.()}
</p>
