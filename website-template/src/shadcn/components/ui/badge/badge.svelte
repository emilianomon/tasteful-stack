<script lang='ts' module>
  import { cn, type WithElementRef } from '@self/shadcn/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { tv,type VariantProps } from 'tailwind-variants';

  export const badgeVariants = tv({
    base: 'inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-colors',
    defaultVariants: {
      variant: 'default',
    },
    variants: {
      variant: {
        critical: 'border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300',
        default: 'border-transparent bg-primary text-primary-foreground',
        info: 'border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300',
        operational: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
        outline: 'border-border text-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        warning: 'border-yellow-500/25 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300',
      },
    },
  });

  export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];

  export type BadgeProps = WithElementRef<HTMLAttributes<HTMLSpanElement>> & {
    variant?: BadgeVariant;
  };
</script>

<script lang='ts'>
  let {
    ref = $bindable(null),
    class: className,
    variant = 'default',
    children,
    ...restProps
  }: BadgeProps = $props();
</script>

<span
  bind:this={ref}
  data-slot='badge'
  class={cn(badgeVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</span>
