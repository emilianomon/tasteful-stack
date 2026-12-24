<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Dialog as DialogPrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: DialogPrimitive.OverlayProps = $props();
</script>
<DialogPrimitive.Overlay
  bind:ref
  data-cmdk-overlay
  class={ccm(styles.overlay, className)}
  {...restProps}
/>

<script lang='ts' module>
  const styles = {
    overlay: ctw`
      fixed
      inset-0
      z-50
      isolate
      bg-foreground/10
      supports-backdrop-filter:backdrop-blur-xs
      data-open:animate-in
      data-closed:animate-out
      data-closed:fade-out-0
      data-open:fade-in-0
      duration-100
      motion-reduce:animate-none
    `,
  } satisfies CtwStyles;
</script>
