import { UnmountableContext } from '@self/abstractions';

type State = {
  isOpened: boolean;
};

export class ProfileSettingsOverlayController extends UnmountableContext {

  public state = this.createState<State>({
    isOpened: false,
  });

  public open() {
    this.state.data.isOpened = true;
  }

}
