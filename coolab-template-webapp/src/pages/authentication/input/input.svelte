<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import * as InputGroup from '@self/shadcn/components/ui/input-group';
  import type { HTMLInputAttributes } from 'svelte/elements';

  type Props = Omit<HTMLInputAttributes, 'files' | 'type' | 'value'> & {
    class?: string;
    ref?: HTMLInputElement | null;
    value?: string;
  };

  let {
    class: className,
    ref = $bindable(null),
    value = $bindable(''),
    ...props
  }: Props = $props();
</script>

<InputGroup.Root class={ccm(styles.wrapper, className)}>
  <InputGroup.Addon>
    <Icon type='mail' />
  </InputGroup.Addon>
  <InputGroup.Input
    bind:ref
    bind:value
    class={styles.input}
    type='email'
    {...props}
  />
</InputGroup.Root>

<script lang='ts' module>
  const styles = {
    input: ctw`
      text-base
    `,
    wrapper: ctw`
      h-10
      rounded-md
    `,
  } satisfies CtwStyles;
</script>
