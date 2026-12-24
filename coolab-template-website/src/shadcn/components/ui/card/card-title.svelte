<script lang='ts' module>
  import { cn, type WithElementRef } from '@self/shadcn/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  export type CardTitleProps = WithElementRef<HTMLAttributes<HTMLHeadingElement>>;
</script>

<script lang='ts'>
  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: CardTitleProps = $props();
</script>

<h3
  bind:this={ref}
  data-slot='card-title'
  class={cn('font-semibold leading-none tracking-tight', className)}
  {...restProps}
>
  {@render children?.()}
</h3>
