<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { HyperText } from '@packages/hyper-text';
  import { AppStore } from '@self/stores';
  import { onDestroy, onMount } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  import { locale as l } from './rotating-subject.locale';

  type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
    characterSet?: string;
    intervalMs?: number;
    scrambleDurationMs?: number;
    subjects?: Array<string>;
  };

  let {
    characterSet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
    class: className = undefined,
    intervalMs = 2200,
    scrambleDurationMs = 520,
    subjects = undefined,
    ...props
  }: Props = $props();
  let locale = $derived(l(AppStore.locale));
  let activeSubjects = $derived(subjects ?? locale.subjects);
  let activeIndex = $state(0);
  let activeSubject = $derived(activeSubjects[activeIndex] ?? '');
  let prefersReducedMotion = $state(false);
  let stableWidth = $derived(`${longestSubjectLength(activeSubjects)}ch`);
  let mediaQuery: MediaQueryList | undefined;

  $effect(() => {
    if(activeSubjects.length <= 1 || prefersReducedMotion) {
      return;
    }

    const interval = setInterval(showNextSubject, intervalMs);

    return () => {
      clearInterval(interval);
    };
  });

  onMount(() => {
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotion = mediaQuery.matches;
    mediaQuery.addEventListener('change', handleMotionPreferenceChange);
  });

  onDestroy(() => {
    mediaQuery?.removeEventListener('change', handleMotionPreferenceChange);
  });

  function handleMotionPreferenceChange(event: MediaQueryListEvent) {
    prefersReducedMotion = event.matches;
  }

  function showNextSubject() {
    activeIndex = (activeIndex + 1) % activeSubjects.length;
  }

  function longestSubjectLength(values: Array<string>) {
    return values.reduce(getLongestLength, 0);
  }

  function getLongestLength(longest: number, value: string) {
    return Math.max(longest, value.length);
  }
</script>

<span
  class={ccm(styles.wrapper, className)}
  style={`--rotating-subject-width: ${stableWidth};`}
  {...props}
>
  <HyperText
    text={activeSubject}
    durationMs={scrambleDurationMs}
    {characterSet}
  />
</span>

<script lang='ts' module>
  const styles = {
    wrapper: ctw`
      inline-flex
      lg:min-w-[var(--rotating-subject-width)]
    `,
  } satisfies CtwStyles;
</script>
