<script lang='ts' module>
  import { cn, type WithElementRef } from '@self/shadcn/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  export type CardFooterProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang='ts'>
  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: CardFooterProps = $props();
</script>

<div
  bind:this={ref}
  data-slot='card-footer'
  class={cn('flex items-center px-6', className)}
  {...restProps}
>
  {@render children?.()}
</div>
