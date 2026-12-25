<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { SiriOrb } from '@packages/siri-orb';
  import { Page, PageContent } from '@self/atoms';
  import { ThemeSwitch } from '@self/components';
  import { authenticatedRoutes, router } from '@self/router';
  import { UsersService } from '@self/services';
  import { Card, CardContent } from '@self/shadcn/components/ui/card';
  import { Label } from '@self/shadcn/components/ui/label';
  import { AppStore, UserStore } from '@self/stores';

  import { locale as l } from './authentication.page.locale';
  import { Input } from './input';
  import { LoadingButton } from './loading-button';

  type LocalState = {
    email: string;
    input: HTMLInputElement | null;
    isLoading: boolean;
  };
  const localState = $state<LocalState>({
    email: '',
    input: null,
    isLoading: false,
  });
  let locale = $derived(l(AppStore.state.data.locale));

  async function onSubmit(event: SubmitEvent) {
    event.preventDefault();

    if(localState.isLoading) {
      return;
    }

    localState.isLoading = true;

    try {
      const result = await UsersService.authenticate({ email: localState.email });

      UserStore.signIn(result);

      await router.navigate(authenticatedRoutes.home, {
        replace: true,
        viewTransition: true,
      });
    } catch {
      localState.input?.setCustomValidity(locale.invalidEmail);
      localState.input?.reportValidity();
    } finally {
      localState.isLoading = false;
    }
  }

  function clearValidity() {
    localState.input?.setCustomValidity('');
  }
</script>

<Page>
  <PageContent class={styles.pageContent}>
    <div class={styles.identity}>
      <SiriOrb class={styles.mark} size='60px' />
      <Label class={styles.subtitle}>{locale.subtitle}</Label>
    </div>

    <Card class={styles.card}>
      <CardContent>
        <form onsubmit={onSubmit}>
          <div class={styles.labelWrapper}>
            <Label for='authentication-email' class={styles.emailLabel}>
              {locale.emailLabel}
            </Label>
            <ThemeSwitch class={styles.themeSwitch} />
          </div>
          <Input
            id='authentication-email'
            bind:ref={localState.input}
            bind:value={localState.email}
            autocomplete='email'
            autofocus
            class={styles.emailInput}
            oninput={clearValidity}
            placeholder={locale.emailPlaceholder}
            required
          />
          <LoadingButton class={styles.button} loading={localState.isLoading} type='submit'>
            {locale.authenticateLabel}
          </LoadingButton>
        </form>
      </CardContent>
    </Card>
  </PageContent>
</Page>

<script lang='ts' module>
  const styles = {
    button: ctw`
      w-full
    `,
    card: ctw`
      w-full
      sm:w-[400px]
    `,
    emailInput: ctw`
      mb-4
    `,
    emailLabel: ctw`
      self-center
    `,
    identity: ctw`
      mb-6
      flex
      flex-col
      items-center
      justify-center
    `,
    labelWrapper: ctw`
      mb-2
      flex
      flex-row
      justify-between
    `,
    mark: ctw`
      mb-3
      self-center
    `,
    pageContent: ctw`
      items-center
      justify-center
    `,
    subtitle: ctw`
      opacity-60
    `,
    themeSwitch: ctw`
      self-center
    `,
  } satisfies CtwStyles;
</script>
