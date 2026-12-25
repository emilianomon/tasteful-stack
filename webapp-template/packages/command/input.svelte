<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { CommandInput as CommandInputPrimitive, type InputProps } from 'cmdk-sv';

  let {
    class: className,
    value = $bindable(),
    ...restProps
  }: InputProps = $props();
</script>
<CommandInputPrimitive
  bind:value
  class={ccm(styles.input, className)}
  {...restProps}
/>

<script lang='ts' module>
  const styles = {
    input: ctw`
      h-12
      w-full
      border-0
      border-b
      border-border
      rounded-t-xl
      bg-transparent
      px-4
      text-sm
      outline-none
      focus-visible:ring-2
      focus-visible:ring-inset
      focus-visible:ring-ring
      placeholder:text-muted-foreground
    `,
  } satisfies CtwStyles;
</script>
