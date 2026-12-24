<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { onDestroy, onMount } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
    characterSet?: string;
    durationMs?: number;
    respectReducedMotion?: boolean;
    text: string;
  };

  let {
    'aria-label': ariaLabel = undefined,
    characterSet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
    class: className = undefined,
    durationMs = 480,
    respectReducedMotion = true,
    text,
    ...props
  }: Props = $props();

  let displayText = $state('');
  let isMounted = $state(false);
  let prefersReducedMotion = $state(false);
  let animationFrame: number | undefined;
  let mediaQuery: MediaQueryList | undefined;
  let visibleText = $derived(displayText || text);

  $effect(() => {
    if(!isMounted || durationMs <= 0 || respectReducedMotion && prefersReducedMotion) {
      cancelAnimation();
      displayText = text;
      return;
    }

    animateText(text, durationMs, characterSet);
  });

  onMount(() => {
    isMounted = true;

    if(typeof window === 'undefined') {
      return;
    }

    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotion = mediaQuery.matches;
    mediaQuery.addEventListener('change', handleMotionPreferenceChange);
  });

  onDestroy(() => {
    cancelAnimation();
    mediaQuery?.removeEventListener('change', handleMotionPreferenceChange);
  });

  function handleMotionPreferenceChange(event: MediaQueryListEvent) {
    prefersReducedMotion = event.matches;
  }

  function animateText(nextText: string, duration: number, characters: string) {
    cancelAnimation();

    const startedAt = performance.now();
    const finalCharacters = Array.from(nextText);

    function updateFrame(now: number) {
      const elapsed = now - startedAt;
      const progress = Math.min(elapsed / duration, 1);
      const resolvedCount = Math.floor(finalCharacters.length * progress);

      displayText = finalCharacters
        .map((character, index) => resolveCharacter(character, index, resolvedCount, characters))
        .join('');

      if(progress < 1) {
        animationFrame = requestAnimationFrame(updateFrame);
        return;
      }

      displayText = nextText;
      animationFrame = undefined;
    }

    animationFrame = requestAnimationFrame(updateFrame);
  }

  function cancelAnimation() {
    if(animationFrame === undefined) {
      return;
    }

    cancelAnimationFrame(animationFrame);
    animationFrame = undefined;
  }

  function resolveCharacter(
    character: string,
    index: number,
    resolvedCount: number,
    characters: string,
  ) {
    if(character.trim() === '' || index < resolvedCount) {
      return character;
    }

    return randomCharacter(characters);
  }

  function randomCharacter(characters: string) {
    if(characters.length === 0) {
      return '';
    }

    return characters[Math.floor(Math.random() * characters.length)] ?? '';
  }
</script>

<span
  class={ccm(styles.wrapper, className)}
  {...props}
>
  <span class={styles.srOnly}>{ariaLabel ?? text}</span>
  <span aria-hidden='true'>{visibleText}</span>
</span>

<script lang='ts' module>
  const styles = {
    srOnly: ctw`
      sr-only
    `,
    wrapper: ctw`
      inline-block
      tabular-nums
    `,
  } satisfies CtwStyles;
</script>
