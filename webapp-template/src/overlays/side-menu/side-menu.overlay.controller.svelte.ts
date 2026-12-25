import { UnmountableContext } from '@self/abstractions';
import { router, unauthenticatedRoutes } from '@self/router';
import { UserStore, WorkspaceStore } from '@self/stores';

export class SideMenuOverlayController extends UnmountableContext {

  public async logout() {
    WorkspaceStore.closeSession();
    UserStore.state.reset();

    await router.navigate(unauthenticatedRoutes.authentication, {
      replace: true,
      viewTransition: true,
    });
  }

  public async navigate(route: '/' | '/usage') {
    await router.navigate(route, {
      viewTransition: true,
    });
  }

}
